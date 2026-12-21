'use client';
import { useState, useEffect } from 'react';
import { useQuizGameStore } from '@/lib/stores';
import type { LifeCycleQuestion } from '@/lib/quiz/data/life-cycles';
import { shuffle } from '@/lib/utils';
import { useTimeout } from '@/hooks/shared/useTimeout';

export function useLifeCyclesInteraction(current: LifeCycleQuestion, onComplete: () => void) {
  const [placed, setPlaced] = useState<number[]>([]);
  const [shuffled, setShuffled] = useState<number[]>([]);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);
  // Cancelled on unmount, so leaving mid-animation never answers into the reset quiz store.
  const completeTimer = useTimeout();
  const wrongTimer = useTimeout();

  const isCorrect = useQuizGameStore(s => s.isCorrect);
  const nextQuestion = useQuizGameStore(s => s.nextQuestion);

  useEffect(() => {
    const indices: number[] = [0, 1, 2, 3];
    setShuffled(shuffle(indices));
    setPlaced([]);
    setWrongIdx(null);
  }, [current.id]);

  useEffect(() => {
    if (isCorrect !== true) return;
    const t = setTimeout(nextQuestion, 1200);
    return () => clearTimeout(t);
  }, [isCorrect, nextQuestion]);

  const tapStage = (stageIndex: number) => {
    if (isCorrect !== null) return;
    const nextExpected = placed.length;
    if (stageIndex === nextExpected) {
      const newPlaced = [...placed, stageIndex];
      setShuffled(prev => prev.filter(i => i !== stageIndex));
      setPlaced(newPlaced);
      if (newPlaced.length === 4) {
        completeTimer.set(onComplete, 300);
      }
    } else {
      setWrongIdx(stageIndex);
      wrongTimer.set(() => setWrongIdx(null), 500);
    }
  };

  return { placed, shuffled, wrongIdx, isCorrect, tapStage };
}
