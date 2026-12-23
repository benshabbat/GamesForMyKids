'use client';

import { useReadQuestion } from '@/components/game/quiz/useReadQuestion';
import { useSoccerQuestion } from '../hooks/useSoccerQuestion';
import type { SoccerQuestion } from '@/lib/quiz/data/soccer';

export default function SoccerQuestionCard({ current }: { current: SoccerQuestion }) {
  const { isAnswered, isCorrect, currentQuestion } = useSoccerQuestion(current);
  const readAgain = useReadQuestion(current.question);
  if (!currentQuestion) return null;

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md mb-5 text-center">
      <div className="text-6xl mb-3">{currentQuestion.emoji}</div>
      <p className="text-lg font-bold text-gray-800 leading-relaxed">{currentQuestion.question}</p>
      {!isAnswered && (
        <button
          type="button"
          onClick={readAgain}
          aria-label="השמע את השאלה שוב"
          className="mt-3 inline-flex items-center justify-center min-h-11 px-5 py-2 rounded-full bg-green-100 text-green-900 font-bold text-base shadow active:scale-95 transition-transform"
        >
          🔊 שמע שוב
        </button>
      )}
      {isAnswered && (
        <div className={`mt-4 p-3 rounded-xl text-sm leading-relaxed ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          <p className="font-bold">
            {isCorrect ? '✅ נכון! שער!' : `❌ התשובה: ${currentQuestion.answers[currentQuestion.correctIndex]}`}
          </p>
          <p className="text-xs mt-1">💡 {currentQuestion.funFact}</p>
        </div>
      )}
    </div>
  );
}
