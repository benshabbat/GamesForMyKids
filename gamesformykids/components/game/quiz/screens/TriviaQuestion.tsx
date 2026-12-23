'use client';
import { QuizQuestionShell } from '@/components/game/quiz';
import { TRIVIA_CATEGORY_EMOJIS, type TriviaQuestion as Q } from '@/lib/quiz/data/trivia';

interface Props {
  current: Q;
  choices: string[];
  correctLabel: string;
  onSelect: (v: string) => void;
}

export default function TriviaQuestion({ current, choices, correctLabel, onSelect }: Props) {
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
      speakText={current.question}
    >
      <span className="text-sm font-bold text-amber-700">{TRIVIA_CATEGORY_EMOJIS[current.category]} {current.category}</span>
      <p className="text-xl font-bold text-gray-800 mt-2">{current.question}</p>
    </QuizQuestionShell>
  );
}
