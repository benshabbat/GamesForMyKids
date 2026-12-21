"use client";

import type { ReactNode } from 'react';
import type { MathChallenge } from '@/lib/types';
import { useMathChallengeStore } from '@/lib/stores/mathChallengeStore';
import { useCountingChallengeStore } from '@/lib/stores/countingChallengeStore';

/** White panel shared by the number challenges; `titleClassName` sets each game's title colour and spacing. */
function ChallengePanel({ title, titleClassName, children }: { title: ReactNode; titleClassName: string; children: ReactNode }) {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl text-center">
      <h2 className={`text-2xl font-bold ${titleClassName}`}>{title}</h2>
      {children}
    </div>
  );
}

// ─── Math ─────────────────────────────────────────────────────────────────────

const MAX_EMOJI_VISIBLE = 10;

const OPERATION_SYMBOLS: Record<MathChallenge['operator'], string> = {
  '+': '➕',
  '-': '➖',
  '*': '✖️',
  '/': '➗',
};

function EmojiRow({ count, emoji, crossed }: { count: number; emoji: string; crossed?: boolean }) {
  const visible = Math.min(count, MAX_EMOJI_VISIBLE);
  return (
    <div className="flex flex-wrap justify-center gap-1">
      {Array.from({ length: visible }).map((_, i) => (
        <span key={i} className="text-3xl leading-none relative">
          {emoji}
          {crossed && (
            <span className="absolute inset-0 flex items-center justify-center text-red-500 text-4xl font-black pointer-events-none">
              ×
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

/** The exercise as numbers and emoji groups; subtracted emojis are crossed out. */
export function MathChallengeBox() {
  const challenge = useMathChallengeStore((s) => s.challenge);

  if (!challenge) return null;

  const { operand1, operand2, operator, emoji } = challenge;

  return (
    <ChallengePanel title="פתור את התרגיל" titleClassName="text-orange-800 mb-6">
      {/* LTR: an exercise reads left to right, or "10 − 4 = ?" shows as "? = 4 − 10" in the RTL page. */}
      <div dir="ltr" className="flex items-center justify-center gap-6 flex-wrap">
        <div className="flex flex-col items-center gap-2">
          <span className="text-4xl font-black text-blue-700">{operand1}</span>
          <EmojiRow count={operand1} emoji={emoji} />
        </div>

        <span className="text-5xl">{OPERATION_SYMBOLS[operator]}</span>

        <div className="flex flex-col items-center gap-2">
          <span className="text-4xl font-black text-green-700">{operand2}</span>
          {/* Only subtraction takes items away; for × and ÷ a crossed-out row would be wrong. */}
          <EmojiRow count={operand2} emoji={emoji} crossed={operator === '-'} />
        </div>

        <span className="text-5xl font-black text-orange-600">= ?</span>
      </div>
    </ChallengePanel>
  );
}

// ─── Counting ─────────────────────────────────────────────────────────────────

/** The emojis to count; the answer cards show bare numerals. */
export function CountingChallengeBox() {
  const challenge = useCountingChallengeStore((s) => s.challenge);

  if (!challenge) return null;

  const visible = Math.min(challenge.answer, 20);

  return (
    <ChallengePanel title={<>כַּמָּה {challenge.itemPlural} יֵשׁ?</>} titleClassName="text-cyan-800 mb-4">
      <div className="flex flex-wrap justify-center gap-2 text-5xl leading-none mb-2">
        {Array.from({ length: visible }).map((_, i) => (
          <span key={i}>{challenge.emoji}</span>
        ))}
      </div>
    </ChallengePanel>
  );
}
