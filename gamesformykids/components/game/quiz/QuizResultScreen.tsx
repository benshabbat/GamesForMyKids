'use client';

import { type ReactNode } from 'react';
import Link from 'next/link';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { QUIZ_THEMES, type QuizTheme } from './quizTheme';
import GameResultCard, { CertificateButton } from '@/components/game/shared/GameResultCard';
import GameRatingPrompt from '@/components/game/shared/GameRatingPrompt';
import { getNextGameInCategory } from '@/lib/utils/game/getNextGameInCategory';
import WhatsAppShareButton from '@/components/shared/buttons/WhatsAppShareButton';
import ShareCardButton from '@/components/shared/buttons/ShareCardButton';

interface Props {
  onRestart: () => void;
  theme: QuizTheme;
  title?: string;
  /** Replaces the default emoji header when provided */
  headerContent?: ReactNode;
  subtitle?: string;
  /** Override store values for games that don't use quizGameStore */
  correctCount?: number;
  total?: number;
  /** Points earned, for games with their own scoring (riddles-pro: 1–3 per riddle). Default: correctCount × 10. */
  points?: number;
}

export function QuizResultScreen({ onRestart, theme, title = 'כל הכבוד!', headerContent, subtitle, correctCount: correctCountProp, total: totalProp, points }: Props) {
  const storeScore = useQuizGameStore(s => s.score);
  const storeTotal = useQuizGameStore(s => s.total);
  const storeGameType = useQuizGameStore(s => s.gameType);
  const correctCount = correctCountProp ?? storeScore;
  const total        = totalProp ?? storeTotal;
  const t = QUIZ_THEMES[theme];
  const nextGame = storeGameType ? getNextGameInCategory(storeGameType) : null;
  const score = points ?? correctCount * 10;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🌟' : pct >= 50 ? '👍' : '💪';

  return (
    <GameResultCard
      emoji={emoji}
      header={headerContent}
      title={title}
      subtitle={subtitle ?? `ענית נכון על ${correctCount} מתוך ${total} שאלות`}
      gradientClass={t.gradient}
      classes={{
        title: `text-2xl font-bold ${t.text} ${t.textDark} mb-2`,
        subtitle: 'text-gray-600 dark:text-gray-300 mb-4',
        actions: '',
      }}
      celebrate={pct >= 60}
      perfect={pct === 100}
      actions={[
        // Replay is the primary action, as on every other result screen.
        {
          label: 'שחק שוב',
          onClick: onRestart,
          className: `w-full py-4 rounded-2xl ${t.button} text-white font-bold text-xl shadow-lg hover:opacity-90 active:scale-95 transition-[transform,opacity]`,
        },
        ...(nextGame ? [{
          href: nextGame.href,
          label: <><span>{nextGame.emoji} {nextGame.title}</span><span aria-hidden>←</span></>,
          className: 'mt-3 w-full py-3 rounded-2xl border-2 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-bold text-lg flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700 active:scale-95 transition-[transform,background-color]',
        }] : []),
      ]}
      footer={
        <>
          <WhatsAppShareButton text={`${emoji} השגתי ${score} נקודות (${pct}%)! בואו לשחק גם אתם 🎮`} />
          <ShareCardButton gameEmoji={emoji} gameTitle={title} score={score} pct={pct} />
          {pct >= 80 && <CertificateButton emoji={emoji} title={title} scorePercent={pct} />}
          <Link
            href="/"
            className="mt-3 flex items-center justify-center gap-1.5 w-full py-2 text-gray-600 dark:text-gray-400 text-sm hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
          >
            <span aria-hidden>🏠</span>
            <span>חזור לדף הבית</span>
          </Link>
          <GameRatingPrompt gameType={storeGameType} />
        </>
      }
    >
      <div className={`text-5xl font-black ${t.text} ${t.textDark} mb-1`}>{score}</div>
      <p className="text-gray-600 dark:text-gray-300 text-base">נקודות</p>
    </GameResultCard>
  );
}
