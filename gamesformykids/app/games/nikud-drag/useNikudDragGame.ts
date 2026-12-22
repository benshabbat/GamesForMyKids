'use client';
import { useCallback, useMemo, useState } from 'react';
import { useQuizSession } from '@/lib/quiz/useQuizSession';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { NIKUD_QUESTIONS, nikudChoicesFor, type NikudQuestion } from './nikudDragData';
import { speakHebrew } from '@/lib/utils/speech/speaker';
import { shuffle } from '@/lib/utils';
import { useTimeout } from '@/hooks/shared/useTimeout';

const ROUNDS = 10;
const ADVANCE_DELAY_MS = 1000;
const RETRY_DELAY_MS = 1000;

export function useNikudDragGame() {
  const { phase, current, begin, answer, reset } = useQuizSession<NikudQuestion>('nikud-drag');
  const [wrongFlash, setWrongFlash] = useState(false);
  // Cancelled on restart and on unmount, so a pending advance never skips a
  // question in the next session.
  const advanceTimer = useTimeout();
  const wrongFlashTimer = useTimeout();

  const choices = useMemo(() => (current ? shuffle(nikudChoicesFor(current)) : []), [current]);

  const startGame = useCallback(() => {
    advanceTimer.clear();
    wrongFlashTimer.clear();
    setWrongFlash(false);
    begin(shuffle(NIKUD_QUESTIONS).slice(0, ROUNDS));
  }, [begin, advanceTimer, wrongFlashTimer]);

  const selectNikud = useCallback((nikudId: string) => {
    if (!current || wrongFlash) return;
    const isCorrect = nikudId === current.targetNikudId;
    if (isCorrect) {
      answer(nikudId, true);
      advanceTimer.set(() => useQuizGameStore.getState().nextQuestion(), ADVANCE_DELAY_MS);
    } else {
      setWrongFlash(true);
      wrongFlashTimer.set(() => setWrongFlash(false), RETRY_DELAY_MS);
    }
  }, [current, wrongFlash, answer, advanceTimer, wrongFlashTimer]);

  const restart = useCallback(() => {
    advanceTimer.clear();
    wrongFlashTimer.clear();
    setWrongFlash(false);
    reset(shuffle(NIKUD_QUESTIONS).slice(0, ROUNDS));
  }, [reset, advanceTimer, wrongFlashTimer]);

  const replay = useCallback(() => {
    if (current) void speakHebrew(current.ttsText);
  }, [current]);

  return { phase, current, choices, wrongFlash, startGame, selectNikud, restart, replay };
}
