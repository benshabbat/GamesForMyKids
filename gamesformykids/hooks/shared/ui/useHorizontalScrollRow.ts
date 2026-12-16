'use client';
import { useEffect, useState, type RefObject } from 'react';

/**
 * For a horizontally scrolling row (e.g. filter chips):
 * - reports whether it overflows, so an edge fade is only shown when there is
 *   actually more content off-screen;
 * - lets a vertical mouse wheel scroll it sideways, since most desktop users
 *   won't think to drag it. RTL-aware: modern browsers use negative scrollLeft
 *   going "forward" in RTL, so the delta is inverted there.
 */
export function useHorizontalScrollRow(rowRef: RefObject<HTMLElement | null>): { hasOverflow: boolean } {
  const [hasOverflow, setHasOverflow] = useState(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const checkOverflow = () => setHasOverflow(el.scrollWidth > el.clientWidth + 1);
    // ResizeObserver also reports once right after observe(), which covers the first measurement.
    const resizeObserver = new ResizeObserver(checkOverflow);
    resizeObserver.observe(el);
    window.addEventListener('resize', checkOverflow);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, [rowRef]);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const isRtl = getComputedStyle(el).direction === 'rtl';
      el.scrollLeft += isRtl ? -e.deltaY : e.deltaY;
      e.preventDefault();
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [rowRef]);

  return { hasOverflow };
}
