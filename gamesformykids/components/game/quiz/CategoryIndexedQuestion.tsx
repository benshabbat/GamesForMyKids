'use client';

import type { QuizTheme } from './quizTheme';
import { QuizQuestionShell } from './QuizQuestionShell';

interface IndexedQuestion {
  emoji: string;
  category: string;
  question: string;
  answers: string[];
  correctIndex: number;
  funFact?: string;
}

interface Props {
  current: IndexedQuestion;
  choices: string[];
  onSelect: (v: string) => void;
  correctLabel: string;
  theme: QuizTheme;
  categoryColors?: Record<string, string>;
}

export function CategoryIndexedQuestion({ current, choices, correctLabel, onSelect, theme, categoryColors = {} }: Props) {
  return (
    <QuizQuestionShell
      theme={theme}
      choices={choices}
      correctLabel={correctLabel}
      onSelect={onSelect}
      renderChoice={(v) => current.answers[Number(v)]}
      funFact={current.funFact ? `💡 ${current.funFact}` : undefined}
      correctMsg="🎉 נכון!"
      // correctLabel is an answer index; the message must name the answer itself.
      wrongMsg={`כמעט! 💙 הנכון: ${current.answers[current.correctIndex]}`}
      speakText={current.question}
    >
      <div className="text-5xl mb-2">{current.emoji}</div>
      <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-3 ${categoryColors[current.category] ?? 'bg-gray-600 text-white'}`}>
        {current.category}
      </span>
      <p className="text-gray-800 text-lg font-bold leading-relaxed">{current.question}</p>
    </QuizQuestionShell>
  );
}
