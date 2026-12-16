'use client';

import { useEffect, useRef, useState } from 'react';

export type SpinPhase = 'ready' | 'spinning' | 'answering';

const SPIN_DURATION_MS = 2500;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

/** 4–6 full turns plus a random landing angle. */
function randomSpinDegrees() {
  return (4 + Math.floor(Math.random() * 3)) * 360 + Math.random() * 360;
}

/**
 * The word-wheel spin: 'ready' → 'spinning' (eased rAF animation of the disc's
 * rotation) → 'answering', calling `onSpinEnd` when it stops. A new
 * `questionId` starts back at 'ready'; the disc keeps its angle between
 * questions so the next spin continues from where it landed.
 */
export function useWordWheelSpin(questionId: number, onSpinEnd: () => void) {
  // The phase belongs to one question — a different id reads as 'ready'.
  const [spin, setSpin] = useState<{ questionId: number; phase: SpinPhase }>({ questionId, phase: 'ready' });
  const [rotation, setRotation] = useState(0);
  const rotRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
  }, []);

  const spinPhase: SpinPhase = spin.questionId === questionId ? spin.phase : 'ready';

  const startSpin = () => {
    if (spinPhase !== 'ready') return;
    setSpin({ questionId, phase: 'spinning' });

    const startRot = rotRef.current;
    const finalRot = startRot + randomSpinDegrees();
    const startTime = performance.now();

    function animate(now: number) {
      const t = Math.min((now - startTime) / SPIN_DURATION_MS, 1);
      const cur = startRot + (finalRot - startRot) * easeOutCubic(t);
      rotRef.current = cur;
      setRotation(cur);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        rotRef.current = finalRot;
        setRotation(finalRot);
        setSpin({ questionId, phase: 'answering' });
        onSpinEnd();
      }
    }

    rafRef.current = requestAnimationFrame(animate);
  };

  return { spinPhase, rotation, startSpin };
}
