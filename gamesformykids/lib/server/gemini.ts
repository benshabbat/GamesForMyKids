import 'server-only';
import { NextResponse } from 'next/server';
import { ApiError, GoogleGenAI, SafetyFilterLevel, PersonGeneration } from '@google/genai';
import type { GenerateImagesResponse } from '@google/genai';
import { createClient } from '@/lib/supabase/server';
import { checkRateLimit, type RateLimitRule } from '@/lib/server/rateLimit';

/**
 * ===============================================
 * Gemini / Imagen + request guards — shared by the AI routes
 * ===============================================
 */

let client: GoogleGenAI | null = null;

/** One lazily created client shared by every AI route. */
export function getGeminiClient(): GoogleGenAI {
  client ??= new GoogleGenAI(
    process.env.GEMINI_API_KEY ? { apiKey: process.env.GEMINI_API_KEY } : {}
  );
  return client;
}

export const IMAGE_MODEL = 'imagen-4.0-fast-generate-001';

/**
 * Generates one square PNG with the strictest child-safe settings: aggressive
 * safety filtering and no people.
 */
export function generateSafeImage(prompt: string): Promise<GenerateImagesResponse> {
  return getGeminiClient().models.generateImages({
    model: IMAGE_MODEL,
    prompt,
    config: {
      numberOfImages: 1,
      aspectRatio: '1:1',
      outputMimeType: 'image/png',
      safetyFilterLevel: SafetyFilterLevel.BLOCK_LOW_AND_ABOVE,
      personGeneration: PersonGeneration.DONT_ALLOW,
      includeRaiReason: true,
    },
  });
}

/** Quota (429) and model-availability (404) errors from the Gemini API. */
export function isGeminiQuotaError(error: unknown): boolean {
  return error instanceof ApiError && (error.status === 429 || error.status === 404);
}

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

type AiGuardResult =
  | { ok: true; supabase: SupabaseServerClient; userId: string | null }
  | { ok: false; response: NextResponse<{ success: false; error: string }> };

interface AiGuardOptions {
  rule: RateLimitRule;
  /** Hebrew message returned with the 429. */
  rateLimitMessage: string;
  /** When set, anonymous callers get a 401 with this message (before the rate limit). */
  unauthorizedMessage?: string;
}

/**
 * Resolves the Supabase user and applies the route's rate limit. Returns either
 * the client + user id, or the ready-made 401 / 429 response.
 */
export async function guardAiRequest(
  request: Request,
  { rule, rateLimitMessage, unauthorizedMessage }: AiGuardOptions,
): Promise<AiGuardResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (unauthorizedMessage !== undefined && !user) {
    return {
      ok: false,
      response: NextResponse.json({ success: false, error: unauthorizedMessage }, { status: 401 }),
    };
  }

  const userId = user?.id ?? null;
  const { allowed, retryAfterSeconds } = await checkRateLimit(request, userId, rule);

  if (!allowed) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, error: rateLimitMessage },
        { status: 429, headers: { 'Retry-After': String(retryAfterSeconds) } },
      ),
    };
  }

  return { ok: true, supabase, userId };
}
