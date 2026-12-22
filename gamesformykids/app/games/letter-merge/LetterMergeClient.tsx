'use client';
import { useLetterMergeStore, WIN_LETTER, WIN_LETTER_NAME } from './letterMergeStore';
import LetterMergeScreen from './components/LetterMergeScreen';
import { createPhaseGameHook } from '@/hooks/shared/progress/createPhaseGameHook';
import MenuScreen, { MenuRules } from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const useLetterMergeGame = createPhaseGameHook(
  useLetterMergeStore,
  'letter-merge',
  (s) => ({ score: s.score, level: 1 }),
  ['result'],
);

const GRADIENT = 'from-blue-100 to-purple-100';
const BUTTON = 'from-blue-500 to-purple-500';

function LetterMergeMenu({ onStart }: { onStart: () => void }) {
  return (
    <MenuScreen
      emoji="א"
      title="מיזוג אותיות"
      description="שחרר אותיות — שתי אותיות זהות מתמזגות לאות הבאה!"
      titleColor="text-blue-800 dark:text-blue-200"
      gradientClass={GRADIENT}
      buttonClass={BUTTON}
      startLabel="התחל! ✨"
      onStart={onStart}
    >
      <MenuRules
        accentClass="bg-blue-50"
        items={[
          '👆 לחץ עמודה כדי להוריד אות',
          <><span className="font-black text-blue-600 dark:text-blue-300" aria-hidden="true">א</span> שתי זהות מתמזגות: א+א←ב</>,
          `🏆 הגע לאות ${WIN_LETTER} (${WIN_LETTER_NAME}) כדי לנצח!`,
        ]}
      />
    </MenuScreen>
  );
}

function LetterMergeResult({ score, won, maxLetter, onRestart }: {
  score: number; won: boolean; maxLetter: string; onRestart: () => void;
}) {
  return (
    <GameResultCard
      emoji={won ? '🏆' : '😅'}
      title={won ? `ניצחת! הגעת לאות ${WIN_LETTER}!` : 'המשחק נגמר'}
      gradientClass={GRADIENT}
      buttonClass={BUTTON}
      score={score}
      stats={[
        { value: score, label: 'ניקוד', bgClass: 'bg-blue-50', textClass: 'text-blue-600', labelClass: 'text-blue-500', countUp: true },
        { value: maxLetter, label: 'האות הגבוהה', bgClass: 'bg-purple-50', textClass: 'text-purple-600', labelClass: 'text-purple-500' },
      ]}
      onRestart={onRestart}
      restartLabel="שחק שוב! 🔄"
    />
  );
}

export default function LetterMergeClient() {
  const { phase, score, won, maxLetterReached, startGame, reset } = useLetterMergeGame();
  if (phase === 'idle')   return <LetterMergeMenu onStart={startGame} />;
  if (phase === 'result') return <LetterMergeResult score={score} won={won} maxLetter={maxLetterReached} onRestart={reset} />;
  return <LetterMergeScreen />;
}
