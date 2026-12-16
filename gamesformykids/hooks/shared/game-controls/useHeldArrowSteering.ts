'use client';
import { useEffect, useRef } from 'react';
import { useHeldKeyControls } from './useHeldKeyControls';

const FRAME_MS = 16;

interface HeldArrowSteeringOptions {
  /** Pixels moved per frame while an arrow key is held. */
  speed: number;
  /** Moves the player by `dx` (negative = left); clamping is up to the game. */
  moveBy: (dx: number) => void;
  /** Steering only applies while this returns true (e.g. phase === 'playing'). */
  canMove: () => boolean;
}

/**
 * Smooth ←/→ steering for canvas arcade games (paddles, ships, dodgers):
 * while an arrow key is held, `moveBy(∓speed)` runs every frame.
 * Both callbacks are read fresh on each frame, so they may close over
 * per-render values.
 */
export function useHeldArrowSteering({ speed, moveBy, canMove }: HeldArrowSteeringOptions) {
  const heldRef = useRef({ left: false, right: false });
  const optionsRef = useRef({ speed, moveBy, canMove });
  useEffect(() => {
    optionsRef.current = { speed, moveBy, canMove };
  });

  useHeldKeyControls({
    ArrowLeft: { onDown: () => { heldRef.current.left = true; }, onUp: () => { heldRef.current.left = false; } },
    ArrowRight: { onDown: () => { heldRef.current.right = true; }, onUp: () => { heldRef.current.right = false; } },
  });

  useEffect(() => {
    const id = setInterval(() => {
      const { speed: step, moveBy: move, canMove: active } = optionsRef.current;
      if (!active()) return;
      if (heldRef.current.left) move(-step);
      if (heldRef.current.right) move(step);
    }, FRAME_MS);
    return () => clearInterval(id);
  }, []);
}
