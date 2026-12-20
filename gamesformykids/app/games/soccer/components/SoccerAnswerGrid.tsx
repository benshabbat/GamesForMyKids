'use client';

import { useMemo } from 'react';
import { shuffle } from '@/lib/utils';
import { useSoccerQuestion } from '../hooks/useSoccerQuestion';
import type { SoccerQuestion } from '@/lib/quiz/data/soccer';

interface Props {
  current: SoccerQuestion;
  onSelect: (idx: number) => void;
}

export default function SoccerAnswerGrid({ current, onSelect }: Props) {
  const { isAnswered, currentQuestion, answerClass } = useSoccerQuestion(current);
  // Answers in a random order, drawn once per question — the data never puts the right one first.
  const order = useMemo(() => shuffle(current.answers.map((_, i) => i)), [current]);
  if (!currentQuestion) return null;

  return (
    <div className="grid grid-cols-2 gap-3 w-full max-w-md">
      {order.map((idx) => (
        <button
          key={idx}
          onClick={() => onSelect(idx)}
          disabled={isAnswered}
          className={answerClass(idx)}
        >
          {currentQuestion.answers[idx]}
        </button>
      ))}
    </div>
  );
}
