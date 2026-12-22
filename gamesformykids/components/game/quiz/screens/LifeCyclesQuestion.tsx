'use client';

import { QUIZ_THEMES } from '@/components/game/quiz/quizTheme';
import { QuizProgress } from '@/components/game/quiz/QuizProgress';
import type { LifeCycleQuestion } from '@/lib/quiz/data/life-cycles';
import { useLifeCyclesInteraction } from './useLifeCyclesInteraction';

interface Props {
  current: LifeCycleQuestion;
  /** Called once all stages are placed; `firstTry` is false after any wrong tap. Render with `key={current.id}`. */
  onComplete: (firstTry: boolean) => void;
}

export default function LifeCyclesQuestion({ current, onComplete }: Props) {
  const { placed, shuffled, wrongIdx, isCorrect, tapStage } = useLifeCyclesInteraction(onComplete);
  const t = QUIZ_THEMES['green'];

  return (
    <div className={`min-h-screen bg-linear-to-br ${t.gradient} flex flex-col items-center justify-center p-4`} dir="rtl">
      <div className="bg-white rounded-3xl shadow-2xl p-6 max-w-md w-full">
        <QuizProgress theme="green" />

        {/* Header */}
        <div className="bg-green-50 rounded-2xl p-4 mb-4 text-center">
          <p className="text-base text-green-700 font-semibold mb-1">סדר את מחזור החיים:</p>
          <p className="text-xl font-black text-green-800">{current.name}</p>
        </div>

        {/* Completed slots */}
        <div className="mb-4">
          <p className="text-sm text-gray-500 text-center mb-2">סדר נכון:</p>
          <div className="flex gap-2 justify-center">
            {[0, 1, 2, 3].map(pos => {
              const stageIdx = placed[pos];
              const stage = stageIdx !== undefined ? current.stages[stageIdx] : undefined;
              return (
                <div
                  key={pos}
                  className={`flex flex-col items-center gap-0.5 w-16 h-20 rounded-xl border-2 transition-colors duration-300 ${
                    stage
                      ? 'border-green-400 bg-green-50'
                      : 'border-dashed border-green-200 bg-gray-50'
                  }`}
                >
                  {stage ? (
                    <>
                      <span className="text-2xl mt-2">{stage.emoji}</span>
                      <span className="text-sm text-green-700 font-bold text-center leading-tight px-1">
                        {stage.label}
                      </span>
                    </>
                  ) : (
                    <span className="text-lg text-green-200 mt-4 font-bold">{pos + 1}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Available tiles */}
        {shuffled.length > 0 && (
          <div>
            <p className="text-sm text-gray-500 text-center mb-2">{placed.length === 0 ? 'לחץ על השלב הראשון:' : 'לחץ על השלב הבא:'}</p>
            <div className="grid grid-cols-2 gap-2">
              {shuffled.map(stageIndex => {
                const stage = current.stages[stageIndex];
                if (!stage) return null;
                return (
                  <button
                    key={stageIndex}
                    onClick={() => tapStage(stageIndex)}
                    className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-[transform,background-color,border-color] duration-200 active:scale-95 ${
                      wrongIdx === stageIndex
                        ? 'border-red-400 bg-red-50 scale-95'
                        : 'border-gray-200 bg-gray-50 hover:bg-green-50 hover:border-green-300'
                    }`}
                  >
                    <span className="text-3xl">{stage.emoji}</span>
                    <span className="text-base font-medium text-gray-700 text-center leading-tight">
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Shown once all stages are placed, until the next cycle comes up */}
        {isCorrect !== null && (
          <div className="mt-4 text-center animate-pulse">
            <p className="text-lg font-bold text-green-600">
              {isCorrect ? '🎉 מעולה! המשך לחידה הבאה...' : '👍 סידרת את כל השלבים! המשך לחידה הבאה...'}
            </p>
          </div>
        )}

        {/* Progress dots */}
        <div className="mt-4 flex justify-center gap-1">
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                i < placed.length ? 'bg-green-500' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
