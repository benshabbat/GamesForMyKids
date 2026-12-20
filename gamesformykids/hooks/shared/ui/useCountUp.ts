import { useEffect, useState } from 'react';

/** Counts up to `target` in 20 steps over 0.6s; `done` turns true once it gets there. */
export function useCountUp(target: number) {
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (target === 0) return;
    const steps = 20;
    const increment = target / steps;
    let current = 0;
    const id = setInterval(() => {
      current += increment;
      if (current >= target) {
        setShown(target);
        setDone(true);
        clearInterval(id);
      } else {
        setShown(Math.round(current));
      }
    }, 600 / steps);
    return () => clearInterval(id);
  }, [target]);
  return { shown, done };
}
