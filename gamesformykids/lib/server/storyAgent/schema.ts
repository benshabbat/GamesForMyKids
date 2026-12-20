import 'server-only';
import { Type } from '@google/genai';
import type { StoryResponse } from './types';

// ── Gemini tool declaration ────────────────────────────────

export const gameTools = {
  functionDeclarations: [
    {
      name: 'awardPointsToUser',
      description:
        'מעניקה לילד נקודות כאשר הוא מסיים את הסיפור בהצלחה או פותר חידה משמעותית.',
      parameters: {
        type: Type.OBJECT,
        properties: {
          points: {
            type: Type.INTEGER,
            description: 'כמות הנקודות להעניק (למשל 50, 100)',
          },
        },
        required: ['points'],
      },
    },
  ],
};

// ── JSON output schema ─────────────────────────────────────

export const storyResponseSchema = {
  type: Type.OBJECT,
  properties: {
    storyText: {
      type: Type.STRING,
      description:
        'הקטע הבא בסיפור בעברית חמה ומותאמת לילדים בגילאי 5-10, עם ניקוד מלא על כל מילה',
    },
    choices: {
      type: Type.ARRAY,
      description: '2-3 אפשרויות בחירה להמשך הסיפור, כל אפשרות מנוקדת במלואה',
      items: { type: Type.STRING },
    },
    imagePrompt: {
      type: Type.STRING,
      description:
        'Detailed English prompt for an illustration. Style: children coloring page, black and white line art.',
    },
    isEnding: {
      type: Type.BOOLEAN,
      description: 'האם זהו סוף הסיפור?',
    },
  },
  required: ['storyText', 'choices', 'imagePrompt', 'isEnding'],
};

// ── Response parsing ────────────────────────────────────────

export function parseStoryResponse(text: string | undefined): StoryResponse {
  const parsed = JSON.parse(text ?? '{}');
  if (
    typeof parsed.storyText !== 'string' ||
    !Array.isArray(parsed.choices) ||
    typeof parsed.imagePrompt !== 'string' ||
    typeof parsed.isEnding !== 'boolean'
  ) {
    throw new Error('Model returned a response that did not match the expected story format');
  }
  return parsed;
}
