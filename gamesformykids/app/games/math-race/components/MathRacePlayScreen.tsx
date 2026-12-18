'use client';
import { useMathRaceGame } from '../useMathRaceGame';
import MathRaceProgressBar from './MathRaceProgressBar';
import MathRaceQuestion from './MathRaceQuestion';
import { useChoiceKeys } from '@/hooks/shared/game-controls/useChoiceKeys';
import { KeyboardHint } from '@/components/game/shared/KeyboardHint';

export default function MathRacePlayScreen() {
  const { q, score, timeLeft, totalTime, feedback, streak, correct, total, tap, accuracy } = useMathRaceGame();

  useChoiceKeys(q.choices, tap, !feedback);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex flex-col items-center justify-center p-4 select-none">
      <MathRaceProgressBar timeLeft={timeLeft} score={score} streak={streak} gameTime={totalTime} />
      <MathRaceQuestion q={q} feedback={feedback} streak={streak} onTap={tap} />
      <p className="mt-4 text-xs text-indigo-400">{correct}/{total} נכון · {accuracy}% דיוק</p>
      <KeyboardHint
        hints={q.choices.map((c, i) => ({ key: String(i + 1), label: String(c) }))}
        className="mt-1"
      />
    </div>
  );
}
