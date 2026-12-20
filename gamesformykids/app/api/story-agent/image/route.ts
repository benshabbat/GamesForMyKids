import { NextResponse } from 'next/server';
import { generateSafeImage, guardAiRequest, isGeminiQuotaError } from '@/lib/server/gemini';
import { AI_RATE_LIMITS } from '@/lib/server/rateLimit';
import { sanitisePrompt } from '@/lib/server/promptSafety';
import { logError } from '@/lib/utils/errorUtils';

/**
 * The prompt arrives from the browser (it's the `imagePrompt` the story model
 * produced on the previous turn), which means a caller can send anything at
 * all — it is not trusted just because a model authored the original. The
 * denylist applies here, unlike the story text: the schema asks for this prompt
 * in English, and it drives image generation rather than prose.
 */
const MAX_PROMPT_LENGTH = 600;

export interface StoryImageRequest {
  prompt: string;
}

export interface StoryImageResponse {
  success: boolean;
  imageDataUrl?: string;
  isFallback?: boolean;
  error?: string;
}

// A tiny inline SVG so the image UI has something real to render when Imagen
// isn't reachable yet (no billing on the API key, or a transient outage) —
// no network dependency, no cost, and nothing that needs moderating.
function fallbackImageDataUrl(): string {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">' +
    '<rect width="512" height="512" fill="#eef2ff"/>' +
    '<text x="50%" y="50%" font-size="180" text-anchor="middle" dominant-baseline="central">🪄</text>' +
    '</svg>';
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export async function POST(request: Request): Promise<NextResponse<StoryImageResponse>> {
  try {
    const guard = await guardAiRequest(request, {
      rule: AI_RATE_LIMITS.storyImage,
      rateLimitMessage: 'יותר מדי איורים בזמן קצר, נסו שוב בעוד כמה דקות',
    });
    if (!guard.ok) return guard.response;

    const body: unknown = await request.json();
    const prompt = sanitisePrompt((body as Partial<StoryImageRequest> | null)?.prompt, MAX_PROMPT_LENGTH);

    if (!prompt) {
      return NextResponse.json({ success: false, error: 'לא ניתן לצייר את התיאור הזה' }, { status: 400 });
    }

    try {
      // Same guarantees the coloring route asks for: this image is shown to
      // a 5-10 year old, so filter aggressively and never render people.
      const response = await generateSafeImage(prompt);
      const generated = response.generatedImages?.[0];
      const base64 = generated?.image?.imageBytes;
      if (!base64) {
        // With BLOCK_LOW_AND_ABOVE in play an empty result is usually the safety
        // filter doing its job, not a fault. The illustration is decorative, so
        // show the placeholder rather than surfacing an error to the child.
        logError('[Story Agent Image] Blocked or empty result', generated?.raiFilteredReason);
        return NextResponse.json({ success: true, imageDataUrl: fallbackImageDataUrl(), isFallback: true });
      }
      return NextResponse.json({ success: true, imageDataUrl: `data:image/png;base64,${base64}` });
    } catch (genError) {
      // Quota (billing not enabled, 429) and model-availability (404) errors are
      // expected until billing is turned on for this key — degrade to a
      // placeholder instead of breaking the story flow. Anything else (a real
      // bug, a malformed request) should surface normally via the outer catch.
      if (isGeminiQuotaError(genError)) {
        logError('[Story Agent Image] Falling back to placeholder:', genError);
        return NextResponse.json({ success: true, imageDataUrl: fallbackImageDataUrl(), isFallback: true });
      }
      throw genError;
    }
  } catch (error) {
    // Generic on purpose — see the story route: raw provider messages must not
    // reach the browser.
    logError('[Story Agent Image] Error:', error);
    return NextResponse.json({ success: false, error: 'לא הצלחנו לצייר את האיור' }, { status: 500 });
  }
}
