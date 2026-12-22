'use client';

import { type ReactNode } from 'react';
import MenuScreen from '@/components/game/shared/MenuScreen';
import { QUIZ_THEMES, type QuizTheme } from './quizTheme';
import { useGameStore } from '@/lib/stores/gameStore';
import { useGameTypeStore } from '@/lib/stores/gameTypeStore';

interface Props {
  emoji: string;
  title: string;
  description: string;
  theme: QuizTheme;
  /** Optional preview/example content shown above the button */
  preview?: ReactNode;
  buttonLabel?: string | undefined;
  onStart: () => void;
}

/** A label that already opens with its own emoji is shown as written; otherwise the game emoji leads it. */
const STARTS_WITH_EMOJI = /^\p{Extended_Pictographic}/u;

/** The shared card menu, coloured by the quiz theme, with the stored best score. */
export function QuizMenuScreen({
  emoji,
  title,
  description,
  theme,
  preview,
  buttonLabel = 'התחל לשחק!',
  onStart,
}: Props) {
  const t = QUIZ_THEMES[theme];
  const gameType = useGameTypeStore((s) => s.currentGameType);
  const prevBest = useGameStore((s) => s.highScores[gameType ?? ''] ?? 0);

  return (
    <MenuScreen
      gradientClass={t.gradient}
      titleColor={`${t.text} ${t.textDark}`}
      emoji={emoji}
      title={title}
      description={description}
      onStart={onStart}
      startLabel={STARTS_WITH_EMOJI.test(buttonLabel) || !STARTS_WITH_EMOJI.test(emoji) ? buttonLabel : `${emoji} ${buttonLabel}`}
      buttonClass={t.button}
      footer={prevBest > 0 && (
        <p className={`mt-4 text-sm font-medium ${t.text} ${t.textDark} opacity-75`}>
          🏅 השיא שלך: {prevBest} — אפשר יותר?
        </p>
      )}
    >
      {preview && <div className={`${t.card} rounded-2xl p-4`}>{preview}</div>}
    </MenuScreen>
  );
}
