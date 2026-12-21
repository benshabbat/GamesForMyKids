import type { ReactNode } from 'react';
import LivesDisplay from './LivesDisplay';
import { MathText } from './MathText';

interface HudBarProps {
  lives: number;
  maxLives: number;
  /** Emoji shown in front of the score badge. */
  scoreEmoji: string;
  score: number;
  /** Optional centre item (e.g. a wave counter). */
  middle?: ReactNode;
}

/** Top bar of the question-driven canvas games: lives, optional middle item, score badge. */
export function QuestionHudBar({ lives, maxLives, scoreEmoji, score, middle }: HudBarProps) {
  return (
    <div className="flex items-center justify-between px-4 py-2 bg-blue-950/70 text-white z-10">
      <LivesDisplay lives={lives} max={maxLives} size="text-lg" />
      {middle}
      <div className="text-lg font-bold bg-yellow-400/20 px-3 py-1 rounded-lg text-yellow-300">
        {scoreEmoji} {score}
      </div>
    </div>
  );
}

/** The question banner under the HUD bar; an exercise in a text question stays left to right. */
export function QuestionStrip({ children }: { children: ReactNode }) {
  return (
    <div className="bg-white/10 text-white text-center py-3 px-4 text-xl font-bold z-10 min-h-14 flex items-center justify-center">
      {typeof children === 'string' ? <span><MathText text={children} /></span> : children}
    </div>
  );
}
