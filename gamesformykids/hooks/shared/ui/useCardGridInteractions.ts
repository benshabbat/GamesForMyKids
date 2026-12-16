'use client';
import { useEffect, useRef, useState } from 'react';
import { useTimeout } from '@/hooks/shared/useTimeout';

const HOVER_TOOLTIP_DELAY_MS = 200;
const LONG_PRESS_TOOLTIP_DELAY_MS = 500;
const WRONG_SHAKE_MS = 550;

/**
 * Pointer/keyboard behaviour shared by card grids:
 * - an English tooltip after a short hover or a long press;
 * - a brief shake on the card that was picked wrongly;
 * - real DOM focus kept on the arrow-key "virtual focus" card, so Tab order
 *   and arrow-key navigation don't visibly disagree.
 */
export function useCardGridInteractions(focusedIdx: number | undefined) {
  const [tooltipKey, setTooltipKey] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState<string | null>(null);
  const hoverTimer = useTimeout();
  const longPressTimer = useTimeout();
  const shakeTimer = useTimeout();
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (typeof focusedIdx === 'number' && focusedIdx >= 0) {
      itemRefs.current[focusedIdx]?.focus();
    }
  }, [focusedIdx]);

  const hideTooltip = (timer: ReturnType<typeof useTimeout>) => {
    timer.clear();
    setTooltipKey(null);
  };

  const getTooltipHandlers = (key: string) => ({
    onMouseEnter: () => hoverTimer.set(() => setTooltipKey(key), HOVER_TOOLTIP_DELAY_MS),
    onMouseLeave: () => hideTooltip(hoverTimer),
    onTouchStart: () => longPressTimer.set(() => setTooltipKey(key), LONG_PRESS_TOOLTIP_DELAY_MS),
    onTouchEnd: () => hideTooltip(longPressTimer),
    onTouchMove: () => hideTooltip(longPressTimer),
  });

  const shake = (key: string) => {
    setShakeKey(key);
    shakeTimer.set(() => setShakeKey(null), WRONG_SHAKE_MS);
  };

  const setItemRef = (idx: number) => (el: HTMLDivElement | null) => {
    itemRefs.current[idx] = el;
  };

  return { tooltipKey, shakeKey, getTooltipHandlers, shake, setItemRef };
}
