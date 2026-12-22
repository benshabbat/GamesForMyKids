'use client';
import { QuizQuestionShell } from '@/components/game/quiz';
import { TRIVIA_CAT_CATEGORY_EMOJIS, DIFFICULTY_EMOJIS, type TriviaCatQuestion, type TriviaCatDifficulty } from '@/lib/quiz/data/trivia-categories';

interface Props {
  current: TriviaCatQuestion;
  choices: string[];
  correctLabel: string;
  difficulty: TriviaCatDifficulty;
  streak: number;
  onSelect: (v: string) => void;
}

export default function TriviaCategoriesQuestion({ current, choices, correctLabel, difficulty, streak, onSelect }: Props) {
  return (
    <QuizQuestionShell
      theme="amber"
      choices={choices}
      correctLabel={correctLabel}
      onSelect={onSelect}
      cols={1}
      renderChoice={(v) => current.answers[Number(v)]}
      funFact={current.funFact}
      correctMsg="🌟 מעולה!"
      // correctLabel is an answer index; the message must name the answer itself.
      wrongMsg={`כמעט! 💙 הנכון: ${current.answers[current.correctIndex]}`}
      // Read by the shell, which also stops it on an answer (so "כמעט!" is heard), offers a
      // replay button and goes quiet on the result screen.
      speakText={current.questionNikud ?? current.question}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold text-amber-700">
          {TRIVIA_CAT_CATEGORY_EMOJIS[current.category]} {current.category}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-amber-600">{DIFFICULTY_EMOJIS[difficulty]}</span>
          {streak >= 2 && (
            <span className="text-xs bg-orange-100 text-orange-700 font-bold px-2 py-0.5 rounded-full">
              🔥 {streak} ברצף!
            </span>
          )}
        </div>
      </div>
      <p className="text-xl font-bold text-gray-800 mt-1">{current.question}</p>
    </QuizQuestionShell>
  );
}
