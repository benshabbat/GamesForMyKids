'use client';

import { useCallback, useRef } from 'react';
import { useLetterTraceStore } from './letterTraceStore';
import LetterTraceMenu from './components/LetterTraceMenu';
import LetterCanvas from './components/LetterCanvas';
import { speakHebrew } from '@/lib/utils/speech/speaker';
import { SUCCESS_THRESHOLD } from './components/useLetterCanvas';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import GameResultCard from '@/components/game/shared/GameResultCard';

export default function LetterTraceClient() {
  const { phase, difficulty, letters, currentIndex, score, total, startGame, nextLetter, restart } =
    useLetterTraceStore();
  const resultRef = useRef<number | null>(null);
  const current = letters[currentIndex];

  // The store calls its playing phase 'tracing'; the completion tracker watches for 'playing'.
  const { saveGameResultRef } = useGameCompletion('letter-trace');
  usePhaseGameCompletion(
    phase === 'tracing' ? 'playing' : phase,
    saveGameResultRef,
    () => ({ score, level: difficulty === 'free' ? 2 : 1 }),
    ['result'],
  );

  const handleComplete = useCallback(
    (accuracy: number) => {
      resultRef.current = accuracy;
    },
    [],
  );

  function handleNext() {
    const acc = resultRef.current ?? 0;
    const success = acc >= SUCCESS_THRESHOLD;
    if (current) {
      speakHebrew(current.sound);
    }
    nextLetter(success);
    resultRef.current = null;
  }

  if (phase === 'menu') {
    return <LetterTraceMenu onStart={startGame} />;
  }

  if (phase === 'result') {
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    return (
      <GameResultCard
        emoji="🏆"
        title="כל הכבוד!"
        subtitle={`סיימת את כל ${letters.length} האותיות!`}
        gradientClass="from-green-100 to-teal-200"
        buttonClass="from-green-500 to-teal-500"
        stats={[
          { value: `${pct}%`, label: 'הצלחה', bgClass: 'bg-green-50', textClass: 'text-green-600', labelClass: 'text-green-700' },
          { value: `${score}/${total}`, label: 'אותיות הצלחת', bgClass: 'bg-teal-50', textClass: 'text-teal-600', labelClass: 'text-teal-700' },
        ]}
        onRestart={restart}
        restartLabel="🔄 שחק שוב"
      />
    );
  }

  if (!current) return null;

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-blue-50 to-purple-100 p-4"
    >
      {/* Progress bar */}
      <div className="w-full max-w-sm mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>אות {currentIndex + 1} מתוך {letters.length}</span>
          <span>✅ {score} הצלחות</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-500"
            style={{ width: `${(currentIndex / letters.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-6 max-w-sm w-full text-center">
        {/* Letter header */}
        <div className={`text-8xl font-black bg-linear-to-br ${current.color} bg-clip-text text-transparent mb-1`}>
          {current.char}
        </div>
        <div className="text-base font-semibold text-gray-600 mb-4">{current.name}</div>

        {/* Canvas */}
        <LetterCanvas
          key={`${current.char}-${currentIndex}`}
          letter={current}
          difficulty={difficulty}
          onComplete={handleComplete}
        />

        {/* Buttons */}
        <div className="mt-5 flex gap-3">
          <button
            onClick={handleNext}
            className="flex-1 bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-bold py-3 rounded-2xl transition-all"
          >
            הבאה ←
          </button>
          <button
            onClick={restart}
            className="px-4 bg-gray-100 hover:bg-gray-200 active:scale-95 text-gray-600 font-bold py-3 rounded-2xl transition-all"
          >
            🏠
          </button>
        </div>
      </div>
    </div>
  );
}
