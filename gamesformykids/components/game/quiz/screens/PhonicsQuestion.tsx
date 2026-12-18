'use client';

import { QuizQuestionShell } from '@/components/game/quiz';
import type { PhonicsQuestion } from '@/lib/quiz/data/phonics';
import { usePhonicsInteraction } from './usePhonicsInteraction';

interface Props {
  current: PhonicsQuestion;
  choices: string[];
  onSelect: (choice: string) => void;
}

const renderLetter = (letter: string) => (
  <span className="block text-5xl font-black leading-none">{letter}</span>
);

export default function PhonicsQuestion({ current, choices, onSelect }: Props) {
  const { speak } = usePhonicsInteraction(current);

  return (
    <QuizQuestionShell
      theme="violet"
      choices={choices}
      correctLabel={current.letter}
      onSelect={onSelect}
      correctMsg={`🎉 נכון! ${current.syllable} — ${current.word}`}
      wrongMsg={`💜 ${current.word} מתחיל ב-${current.letter}`}
      renderChoice={renderLetter}
    >
      <div className="text-5xl mb-2" aria-hidden>{current.emoji}</div>

      <button
        type="button"
        onClick={speak}
        className="w-full py-3 mb-3 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg hover:opacity-90 active:scale-95 transition-[transform,opacity] text-lg sm:text-2xl font-black"
        aria-label="לחץ לשמוע את הצליל"
      >
        🔊 שמע את הצליל
      </button>

      <p className="text-gray-600 text-lg font-medium">איזו אות מוציאה את הצליל הזה?</p>
    </QuizQuestionShell>
  );
}
