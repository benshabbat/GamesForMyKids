'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { useGameProgressStore } from '@/lib/stores/gameProgressStore';
import { useSpeedBurstStore } from '@/lib/stores/speedBurstStore';
import { useGameActionsStore } from '@/lib/stores/gameActionsStore';
import { safeGetItem, safeSetItem } from '@/lib/utils/safeStorage';
import { isPageHidden } from '@/lib/utils/game/pageHidden';

const DURATION = 60;
// "_v2": the first version stored points (10 per answer, plus streak bonuses) as the
// number of right answers, so an old best would stand at ten times a real one.
const lsKey = (gt: string) => `gfk_speed_best_v2_${gt}`;

export function useSpeedBurst(gameType: string) {
  const restartBurst = useSpeedBurstStore((s) => s.restart);

  const [timeLeft, setTimeLeft]     = useState(DURATION);
  const [done, setDone]             = useState(false);
  const [personalBest, setPersonalBest] = useState(0);
  const [correct, setCorrect]       = useState(0);
  const [total, setTotal]           = useState(0);

  const startCorrectRef  = useRef(0);
  const startAttemptsRef = useRef(0);

  useEffect(() => {
    const stored = safeGetItem(lsKey(gameType));
    if (stored) setPersonalBest(parseInt(stored, 10) || 0);

    const state = useGameProgressStore.getState();
    startCorrectRef.current  = state.correctAnswers;
    startAttemptsRef.current = state.attempts;
  }, [gameType]);

  useEffect(() => {
    const id = setInterval(() => {
      if (isPageHidden()) return; // the clock stops while the child is away
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          const state = useGameProgressStore.getState();
          // Answers, not points: the score also counts streak bonuses and 10 per answer.
          const c   = state.correctAnswers - startCorrectRef.current;
          const tot = state.attempts       - startAttemptsRef.current;
          setCorrect(c);
          setTotal(tot);
          if (c > 0) {
            const stored = safeGetItem(lsKey(gameType));
            const prev   = parseInt(stored ?? '0', 10) || 0;
            if (c > prev) {
              safeSetItem(lsKey(gameType), String(c));
              setPersonalBest(c);
            }
          }
          setDone(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // A new round, still in speed mode: SpeedBurstTimer remounts this hook (keyed on runId),
  // which restarts the countdown and re-reads the baseline. The game starts over too, so the
  // new round begins at score 0 and level 1 like any new game (the old one is saved).
  const handleRestart = useCallback(() => {
    restartBurst();
    void useGameActionsStore.getState().startGame();
  }, [restartBurst]);
  // The result covers the whole page, so it carries the game's own "finish" too.
  const handleFinish = useCallback(() => { useGameActionsStore.getState().resetGame(); }, []);

  const pct = (timeLeft / DURATION) * 100;
  const barColor = pct > 50 ? 'bg-green-400' : pct > 25 ? 'bg-yellow-400' : 'bg-red-500';

  return { timeLeft, done, personalBest, correct, total, pct, barColor, handleRestart, handleFinish };
}
