'use client';

/**
 * useBalloonPopLoop — manages the balloon-pop animation lifecycle.
 *
 * Extracted from balloonPopStore so that React owns the timer / rAF
 * cleanup (via useEffect return), preventing double-loop on Strict Mode
 * double-invoke and ensuring cleanup on component unmount.
 *
 * The store's startGame action signals intent (phase → 'playing');
 * this hook detects that transition and starts:
 *   - requestAnimationFrame(animate) — moves balloons, detects escapes
 *   - setInterval countdown — ticks timeLeft every second
 *   - setTimeout chain — spawns new balloons at increasing pace
 */

import { useEffect, useRef } from 'react';
import {
  useBalloonPopStore,
  GAME_DURATION,
  BALLOON_COLORS,
  BOMB_CHANCE,
  type Balloon,
} from './balloonPopStore';
import { getRandomItem } from '@/lib/utils';
import { isPageHidden } from '@/lib/utils/game/pageHidden';

/** Movement constants below are "per 60 fps frame"; scaled by the real frame time. */
const FRAME_MS = 1000 / 60;
/** After a tab switch / long stall, never jump more than this many frames at once. */
const MAX_FRAMES_PER_STEP = 3;

export function useBalloonPopLoop() {
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const spawnRef  = useRef<ReturnType<typeof setTimeout>  | null>(null);
  const animRef   = useRef<number>(0);
  const startedAtRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(0);
  const uidRef    = useRef<number>(0);

  // Stale-closure-safe mirror of mutable loop state.
  // Written by the RAF/timer callbacks; read by the same callbacks.
  const st = useRef({ phase: 'menu', score: 0, lives: 5, balloons: [] as Balloon[] });

  useEffect(() => {
    function clearTimers() {
      if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
      if (spawnRef.current)  { clearTimeout(spawnRef.current);  spawnRef.current  = null; }
      cancelAnimationFrame(animRef.current);
    }

    function makeBalloon(): Balloon {
      const { W, H } = useBalloonPopStore.getState();
      const isBomb = Math.random() < BOMB_CHANCE;
      return {
        id: uidRef.current++,
        x:  30 + Math.random() * (W - 60),
        y:  H + 40,
        r:  22 + Math.random() * 18,
        vy: -(0.8 + Math.random() * 1.2),
        color: getRandomItem(BALLOON_COLORS)!,
        isBomb,
        popped:   false,
        popAnim:  0,
      };
    }

    function endGame() {
      clearTimers();
      useBalloonPopStore.getState().endGame();
    }

    function spawnBalloon() {
      if (st.current.phase !== 'playing') return;
      // Balloons don't move in a hidden tab, so new ones would only pile up at the bottom.
      if (!isPageHidden()) {
        st.current.balloons = [...st.current.balloons, makeBalloon()];
        useBalloonPopStore.setState({ balloons: [...st.current.balloons] });
      }
      // Spawns speed up over the first ~6 s of play, based on elapsed time (not frames).
      const elapsedMs = performance.now() - startedAtRef.current;
      const delay = Math.max(500, 1200 - elapsedMs * (2 / FRAME_MS));
      spawnRef.current = setTimeout(spawnBalloon, delay);
    }

    function animate(now: number) {
      if (st.current.phase !== 'playing') return;
      // Time-based movement: same speed on 60 / 120 / 144 Hz screens.
      const frames = Math.min(MAX_FRAMES_PER_STEP, Math.max(0, now - lastFrameRef.current) / FRAME_MS);
      lastFrameRef.current = now;
      let needsUpdate = false;
      const escaped: number[] = [];
      const kept: typeof st.current.balloons = [];

      for (let i = 0; i < st.current.balloons.length; i++) {
        const b = st.current.balloons[i]!;
        if (b.popped) {
          if (b.popAnim >= 1) continue;
          b.popAnim += 0.1 * frames;
          needsUpdate = true;
          kept.push(b);
        } else {
          const ny = b.y + b.vy * frames;
          if (ny + b.r < 0 && !b.isBomb) { escaped.push(b.id); needsUpdate = true; continue; }
          b.y = ny;
          needsUpdate = true;
          kept.push(b);
        }
      }
      st.current.balloons = kept;

      if (escaped.length > 0) {
        st.current.lives = Math.max(0, st.current.lives - escaped.length);
        if (st.current.lives <= 0) {
          useBalloonPopStore.setState({ balloons: [...st.current.balloons], lives: 0 });
          endGame();
          return;
        }
        useBalloonPopStore.setState({ lives: st.current.lives });
      }

      if (needsUpdate) useBalloonPopStore.setState({ balloons: [...st.current.balloons] });
      animRef.current = requestAnimationFrame(animate);
    }

    function startLoop() {
      clearTimers();
      st.current = { phase: 'playing', score: 0, lives: 5, balloons: [] };
      startedAtRef.current = performance.now();
      lastFrameRef.current = startedAtRef.current;

      let t = GAME_DURATION;
      timerRef.current = setInterval(() => {
        if (isPageHidden()) return; // the clock stops while the child is away
        t--;
        useBalloonPopStore.setState({ timeLeft: t });
        if (t <= 0) endGame();
      }, 1000);

      spawnRef.current = setTimeout(spawnBalloon, 600);
      animRef.current  = requestAnimationFrame(animate);
    }

    // Subscribe to phase changes — start the loop when game starts.
    const unsubscribe = useBalloonPopStore.subscribe((state, prev) => {
      if (state.phase === 'playing' && prev.phase !== 'playing') {
        startLoop();
      } else if (state.phase !== 'playing') {
        st.current.phase = state.phase;
      }
    });

    // Sync lives/score written by the store's pop action back into st.
    // This prevents the RAF from using a stale lives value after a pop.
    const unsubPop = useBalloonPopStore.subscribe((state) => {
      if (state.phase === 'playing') {
        st.current.lives  = state.lives;
        st.current.score  = state.score;
        st.current.balloons = state.balloons;
      }
    });

    return () => {
      unsubscribe();
      unsubPop();
      clearTimers();
      // The store outlives this component (client-side navigation). If the player leaves
      // mid-game the phase would stay 'playing' on return, but the loop above only starts
      // on a transition *into* 'playing' — a frozen board with no menu. Reset instead.
      useBalloonPopStore.getState().resetToMenu();
    };
  }, []);
}
