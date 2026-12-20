import { NextResponse } from 'next/server';
import { getGeminiClient, guardAiRequest } from '@/lib/server/gemini';
import { AI_RATE_LIMITS } from '@/lib/server/rateLimit';
import { normaliseModelText } from '@/lib/server/promptSafety';
import { sanitiseStoryHistory } from '@/lib/server/storyHistory';
import { logError } from '@/lib/utils/errorUtils';
import type { StoryAgentRequest, StoryAgentResponse } from '@/lib/server/storyAgent/types';
import { gameTools, storyResponseSchema, parseStoryResponse } from '@/lib/server/storyAgent/schema';
import {
  MAX_CHOICE_LENGTH,
  STORY_MODEL,
  STORY_SYSTEM_INSTRUCTION,
  buildStoryPrompt,
} from '@/lib/server/storyAgent/prompt';
import { awardPointsToUser } from '@/lib/server/storyAgent/awardPoints';

export type { StoryResponse, StoryAgentRequest, StoryAgentResponse } from '@/lib/server/storyAgent/types';

export async function POST(request: Request): Promise<NextResponse<StoryAgentResponse>> {
  try {
    // The story game is intentionally playable without an account, so a missing
    // session is fine here — the user id is only used to key the rate limit and
    // to persist points when there's somewhere to persist them to.
    const guard = await guardAiRequest(request, {
      rule: AI_RATE_LIMITS.storyAgent,
      rateLimitMessage: 'המספר סיפורים צריך לנוח רגע, נסו שוב בעוד כמה דקות',
    });
    if (!guard.ok) return guard.response;
    const { supabase, userId } = guard;

    const body: unknown = await request.json();
    const rawBody = (typeof body === 'object' && body !== null ? body : {}) as Partial<StoryAgentRequest>;
    const history = sanitiseStoryHistory(rawBody.history);

    // A choice gets interpolated into the prompt, so it's capped and normalised
    // — but not denylisted. The text is one of the options the story model
    // itself wrote a turn earlier, and the image-prompt denylist would reject
    // ordinary story words: "דם" (blood) is a substring of "אדם" (person).
    const userChoice =
      rawBody.userChoice === undefined
        ? undefined
        : normaliseModelText(rawBody.userChoice, MAX_CHOICE_LENGTH) ?? undefined;

    if (rawBody.userChoice !== undefined && userChoice === undefined) {
      return NextResponse.json(
        { success: false, error: 'לא ניתן להמשיך עם הבחירה הזו, נסו אפשרות אחרת' },
        { status: 400 },
      );
    }

    const prompt = buildStoryPrompt(userChoice);

    const response = await getGeminiClient().models.generateContent({
      model: STORY_MODEL,
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] },
      ],
      config: {
        systemInstruction: STORY_SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: storyResponseSchema,
        tools: [gameTools],
      },
    });

    // Handle function call (e.g. awarding points at story end)
    const functionCalls = response.functionCalls;
    if (functionCalls && functionCalls.length > 0) {
      const call = functionCalls[0];
      if (call && call.name === 'awardPointsToUser') {
        const args = call.args as { points: number };
        const actionData = await awardPointsToUser(supabase, userId, args.points);
        const agentResponse = parseStoryResponse(response.text);
        return NextResponse.json({
          success: true,
          agentResponse,
          actionTriggered: 'awardPointsToUser',
          actionData,
        });
      }
    }

    const agentResponse = parseStoryResponse(response.text);
    return NextResponse.json({ success: true, agentResponse });
  } catch (error) {
    // Deliberately generic: the raw message can carry model/provider internals
    // and stack detail, and this response is rendered straight to a child.
    logError('[Story Agent] Error:', error);
    return NextResponse.json(
      { success: false, error: 'משהו השתבש בסיפור, נסו שוב' },
      { status: 500 },
    );
  }
}
