'use client';
import { useState } from 'react';
import { useTimeout } from '@/hooks/shared/useTimeout';
import { shuffleOptions } from '@/lib/quiz/shuffleOptions';
import type { ComprehensionQuestion } from '../data/songs';

/** Time the right/wrong colouring stays up before moving on. */
const FEEDBACK_MS = 1500;

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong' | 'dimmed';

/**
 * Select-then-confirm answering for one song question. Options are shuffled
 * once per question (the parent keys the quiz by question) so the right answer
 * is not always the first button; `selected` and `correctIndex` are display
 * positions, while `onAnswer` still receives the index into the original
 * options.
 */
export function useSongQuizAnswer(question: ComprehensionQuestion, onAnswer: (idx: number) => void) {
  const [{ options, correctIndex, order }] = useState(() =>
    shuffleOptions(question.options, question.correctIndex),
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const submitTimer = useTimeout();

  const select = (idx: number) => {
    if (!submitted) setSelected(idx);
  };

  const submit = () => {
    if (selected === null) return;
    setSubmitted(true);
    submitTimer.set(() => onAnswer(order[selected]!), FEEDBACK_MS);
  };

  const optionState = (idx: number): OptionState => {
    if (!submitted) return selected === idx ? 'selected' : 'idle';
    if (idx === correctIndex) return 'correct';
    if (idx === selected) return 'wrong';
    return 'dimmed';
  };

  return {
    options,
    correctAnswer: options[correctIndex],
    selected,
    submitted,
    isCorrect: selected === correctIndex,
    select,
    submit,
    optionState,
  };
}
