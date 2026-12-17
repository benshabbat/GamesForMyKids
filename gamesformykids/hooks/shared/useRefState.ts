'use client';
import { useCallback, useRef, useState } from 'react';

/**
 * State that is mirrored into a ref synchronously. Canvas loops read `ref.current` every frame
 * (so they never see a stale value), while React renders from the `state` value.
 * Replaces the `useState` + `useRef` + `ref.current = x; setX(x)` boilerplate in arcade hooks.
 */
export function useRefState<T>(initial: T) {
  const [state, setState] = useState<T>(initial);
  const ref = useRef<T>(initial);
  const set = useCallback((value: T) => {
    ref.current = value;
    setState(value);
  }, []);
  return [state, set, ref] as const;
}
