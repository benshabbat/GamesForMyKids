'use client';
import { useState, useEffect, useRef } from 'react';
import { useQuizGameStore } from '@/lib/stores';
import { shuffle } from '@/lib/utils';
import { useTimeout } from '@/hooks/shared/useTimeout';

const STAGE_COUNT = 4;
// The tapped tile leaves the grid and the next one slides under the finger: a tap this soon
// after a right one is the second half of a double tap, not a wrong choice.
const TAP_GUARD_MS = 350;

/** The tiles in a random order that is never already the answer (then the child just reads it off). */
function shuffledStages(): number[] {
  const inOrder = Array.from({ length: STAGE_COUNT }, (_, i) => i);
  let order = shuffle(inOrder);
  while (order.every((stage, i) => stage === i)) order = shuffle(inOrder);
  return order;
}

/**
 * One cycle's tapping. Mount it once per cycle (the question is keyed by the cycle's id), so
 * every cycle starts with empty slots — never a frame of the previous cycle's solved row.
 * `onComplete(firstTry)` reports whether the cycle was ordered without a wrong tap.
 */
export function useLifeCyclesInteraction(onComplete: (firstTry: boolean) => void) {
  const [placed, setPlaced] = useState<number[]>([]);
  const [shuffled, setShuffled] = useState<number[]>(shuffledStages);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);
  const mistakesRef = useRef(0);
  const lockedUntilRef = useRef(0);
  // Cancelled on unmount, so leaving mid-animation never answers into the reset quiz store.
  const completeTimer = useTimeout();
  const wrongTimer = useTimeout();

  const isCorrect = useQuizGameStore(s => s.isCorrect);
  const nextQuestion = useQuizGameStore(s => s.nextQuestion);

  // A finished cycle moves on by itself, with or without mistakes (there is no "next" button).
  useEffect(() => {
    if (isCorrect === null) return;
    const t = setTimeout(nextQuestion, 1200);
    return () => clearTimeout(t);
  }, [isCorrect, nextQuestion]);

  const tapStage = (stageIndex: number) => {
    if (isCorrect !== null || placed.length === STAGE_COUNT) return;
    const now = Date.now();
    if (now < lockedUntilRef.current) return;
    if (stageIndex === placed.length) {
      lockedUntilRef.current = now + TAP_GUARD_MS;
      const newPlaced = [...placed, stageIndex];
      setShuffled(prev => prev.filter(i => i !== stageIndex));
      setPlaced(newPlaced);
      if (newPlaced.length === STAGE_COUNT) {
        completeTimer.set(() => onComplete(mistakesRef.current === 0), 300);
      }
    } else {
      mistakesRef.current += 1;
      setWrongIdx(stageIndex);
      wrongTimer.set(() => setWrongIdx(null), 500);
    }
  };

  return { placed, shuffled, wrongIdx, isCorrect, tapStage };
}
