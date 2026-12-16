import type { RacerQuestion } from '../hebrewRacerData';

interface RacerQuestionModalProps {
  question: RacerQuestion;
  choices: string[];
  onAnswer: (choice: string) => void;
  onReplay: () => void;
}

export default function RacerQuestionModal({ question, choices, onAnswer, onReplay }: RacerQuestionModalProps) {
  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10">
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl" dir="rtl">
        <div className="text-center mb-4">
          <div className="text-4xl mb-1">{question.emoji}</div>
          <p className="text-xl font-black text-gray-800 leading-snug">{question.question}</p>
          <button
            onClick={onReplay}
            className="text-sm text-sky-500 hover:text-sky-700 mt-1 underline"
          >
            🔊 שמע שוב
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {choices.map((choice) => (
            <button
              key={choice}
              onClick={() => onAnswer(choice)}
              className="bg-sky-50 hover:bg-sky-100 active:scale-95 border-2 border-sky-200 hover:border-sky-400 text-sky-900 font-bold py-3 px-2 rounded-2xl text-lg transition-all"
            >
              {choice}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
