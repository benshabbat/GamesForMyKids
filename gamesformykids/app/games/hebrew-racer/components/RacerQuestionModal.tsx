import { MathText } from '@/components/game/shared/MathText';
import type { RacerQuestion } from '../hebrewRacerData';

interface RacerQuestionModalProps {
  question: RacerQuestion;
  choices: string[];
  onAnswer: (choice: string) => void;
  onReplay: () => void;
  /** After a wrong answer: stop answering and show which choice was right. */
  revealAnswer?: boolean;
}

export default function RacerQuestionModal({ question, choices, onAnswer, onReplay, revealAnswer = false }: RacerQuestionModalProps) {
  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10">
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl" dir="rtl">
        <div className="text-center mb-4">
          <div className="text-4xl mb-1">{question.emoji}</div>
          <p className="text-xl font-black text-gray-800 leading-snug"><MathText text={question.question} /></p>
          <button
            onClick={onReplay}
            className="text-sm text-sky-500 hover:text-sky-700 mt-1 underline"
          >
            🔊 שמע שוב
          </button>
        </div>
        {revealAnswer && (
          <p className="text-center text-red-600 font-bold mb-3" role="status">
            ❌ לא נכון — התשובה: {question.answer}
          </p>
        )}
        <div className="grid grid-cols-2 gap-3">
          {choices.map((choice) => (
            <button
              key={choice}
              onClick={() => onAnswer(choice)}
              disabled={revealAnswer}
              className={`active:scale-95 border-2 font-bold py-3 px-2 rounded-2xl text-lg transition-all ${
                revealAnswer
                  ? choice === question.answer
                    ? 'bg-green-100 border-green-500 text-green-800'
                    : 'bg-gray-50 border-gray-200 text-gray-400'
                  : 'bg-sky-50 hover:bg-sky-100 border-sky-200 hover:border-sky-400 text-sky-900'
              }`}
            >
              {choice}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
