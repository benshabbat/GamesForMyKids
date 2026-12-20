import { NextResponse } from 'next/server';
import sharp from 'sharp';
import { generateSafeImage, guardAiRequest, isGeminiQuotaError } from '@/lib/server/gemini';
import { AI_RATE_LIMITS } from '@/lib/server/rateLimit';
import { sanitisePrompt } from '@/lib/server/promptSafety';
import { logError } from '@/lib/utils/errorUtils';

const MAX_PROMPT_LENGTH = 200;
const DAILY_GENERATION_LIMIT = 5;

export interface GenerateColoringPageResponse {
  success: boolean;
  page?: { id: string; src: string; width: number; height: number };
  error?: string;
}

export async function POST(request: Request): Promise<NextResponse<GenerateColoringPageResponse>> {
  try {
    // Burst guard on top of the daily cap below: the daily count is a single
    // read-then-write, so a flood of parallel requests can slip past it before
    // any of them have inserted a row.
    const guard = await guardAiRequest(request, {
      rule: AI_RATE_LIMITS.coloringGenerate,
      rateLimitMessage: 'יותר מדי בקשות בזמן קצר, נסו שוב בעוד כמה דקות',
      unauthorizedMessage: 'יש להתחבר כדי ליצור דפי צביעה חדשים',
    });
    if (!guard.ok) return guard.response;
    const { supabase } = guard;
    const userId = guard.userId as string;

    const body = await request.json();
    const rawPrompt = sanitisePrompt(body?.prompt, MAX_PROMPT_LENGTH);

    if (!rawPrompt) {
      return NextResponse.json(
        { success: false, error: 'לא ניתן ליצור תמונה מהתיאור הזה, נסו תיאור אחר' },
        { status: 400 },
      );
    }

    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { count } = await supabase
      .from('generated_coloring_pages')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .gte('created_at', since);

    if ((count ?? 0) >= DAILY_GENERATION_LIMIT) {
      return NextResponse.json(
        { success: false, error: 'הגעת למכסה היומית של דפי צביעה חדשים, נסו שוב מחר' },
        { status: 429 },
      );
    }

    const fullPrompt =
      'A black-and-white coloring book page for young children. Simple, bold, ' +
      'clean thick black outlines only, no shading, no gray tones, no color fills, ' +
      'flat plain white background, friendly cartoon style, appropriate for a 3-8 ' +
      'year old child. The picture shows: ' + rawPrompt +
      '. No text or letters anywhere in the image. No violence, no scary or ' +
      'frightening imagery, no realistic human faces, no brand logos.';

    const response = await generateSafeImage(fullPrompt);

    const generated = response.generatedImages?.[0];
    const imageBytes = generated?.image?.imageBytes;

    if (!imageBytes) {
      logError('[Coloring Generate] Blocked or empty result', generated?.raiFilteredReason);
      return NextResponse.json(
        { success: false, error: 'לא הצלחנו ליצור תמונה מהתיאור הזה, נסו לתאר משהו אחר' },
        { status: 422 },
      );
    }

    const buffer = Buffer.from(imageBytes, 'base64');
    const metadata = await sharp(buffer).metadata();
    const width = metadata.width ?? 1024;
    const height = metadata.height ?? 1024;

    const path = `${userId}/${crypto.randomUUID()}.png`;
    const { error: uploadError } = await supabase.storage
      .from('coloring-pages')
      .upload(path, buffer, { contentType: 'image/png', upsert: false });

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage.from('coloring-pages').getPublicUrl(path);

    const { data: row, error: insertError } = await supabase
      .from('generated_coloring_pages')
      .insert({ user_id: userId, prompt: rawPrompt, image_url: publicUrl, width, height })
      .select()
      .single();

    if (insertError) throw insertError;

    return NextResponse.json({
      success: true,
      page: { id: row.id, src: publicUrl, width, height },
    });
  } catch (error) {
    if (isGeminiQuotaError(error)) {
      logError('[Coloring Generate] Gemini API unavailable', error);
      return NextResponse.json(
        { success: false, error: 'שירות היצירה עמוס כרגע, נסו שוב בעוד כמה דקות' },
        { status: 503 },
      );
    }
    logError('[Coloring Generate] Error:', error);
    return NextResponse.json(
      { success: false, error: 'משהו השתבש, נסו שוב' },
      { status: 500 },
    );
  }
}
