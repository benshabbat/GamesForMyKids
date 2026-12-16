'use client';
import type { SongData, ComprehensionQuestion } from '../data/songs';
import { useSongQuizAnswer, type OptionState } from '../hooks/useSongQuizAnswer';

const OPTION_BASE = 'p-4 rounded-xl border-2 font-semibold text-center transition-colors text-base cursor-pointer ';

const OPTION_STYLES: Record<OptionState, string> = {
  idle: 'border-gray-200 bg-white text-gray-700 hover:border-purple-300 hover:bg-purple-50',
  selected: 'border-purple-500 bg-purple-100 text-purple-800',
  correct: 'border-green-500 bg-green-100 text-green-800',
  wrong: 'border-red-400 bg-red-100 text-red-700',
  dimmed: 'border-gray-100 bg-white text-gray-400',
};

interface Props {
  song: SongData;
  question: ComprehensionQuestion;
  questionNum: number;
  onAnswer: (idx: number) => void;
}

export default function SongQuiz({ song, question, questionNum, onAnswer }: Props) {
  const { options, correctAnswer, selected, submitted, isCorrect, select, submit, optionState } =
    useSongQuizAnswer(question, onAnswer);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex flex-col items-center p-6" dir="rtl">
      <div className="w-full max-w-md mt-6">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">{song.emoji}</div>
          <h2 className="text-xl font-bold text-purple-700">{song.title}</h2>
          <p className="text-purple-500 mt-1">שאלה {questionNum} מתוך 2</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <p className="text-xl font-bold text-center text-purple-800 mb-6">{question.question}</p>
          <div className="grid grid-cols-2 gap-3">
            {options.map((option, idx) => (
              <button
                key={idx}
                className={OPTION_BASE + OPTION_STYLES[optionState(idx)]}
                onClick={() => select(idx)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {!submitted ? (
          <button
            onClick={submit}
            disabled={selected === null}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-bold text-lg shadow hover:bg-purple-700 disabled:opacity-40 transition-colors"
          >
            אישור
          </button>
        ) : (
          <div
            className={`text-center text-2xl font-bold ${
              isCorrect ? 'text-green-600' : 'text-red-500'
            }`}
          >
            {isCorrect ? '✅ כל הכבוד!' : `❌ הנכון: ${correctAnswer}`}
          </div>
        )}
      </div>
    </div>
  );
}
