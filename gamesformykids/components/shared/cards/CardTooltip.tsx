'use client';
import { useLayoutEffect, useRef, useState } from 'react';

const EDGE_GAP_PX = 8;

/**
 * The English name (and fun fact) shown above a card on hover / long press.
 * It is centred on the card, wraps instead of running on, and is nudged sideways so it
 * never leaves the screen: a card in the edge column of a phone grid used to push a
 * one-line fun fact past the viewport, cutting it off and making the page scroll sideways.
 */
export function CardTooltip({ label, funFact }: { label: string; funFact: string | null }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const { left, right } = el.getBoundingClientRect();
    const maxRight = window.innerWidth - EDGE_GAP_PX;
    if (left < EDGE_GAP_PX) setShift(EDGE_GAP_PX - left);
    else if (right > maxRight) setShift(maxRight - right);
  }, [label, funFact]);

  // The whole tooltip moves (moving only the bubble left its wrapper hanging off the
  // screen, which still scrolled the page); the arrow moves back so it keeps pointing
  // at the card.
  return (
    <div
      ref={wrapRef}
      style={shift ? { transform: `translateX(${shift}px)` } : undefined}
      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 pointer-events-none"
      dir="ltr"
    >
      <div className="bg-gray-900 text-white text-sm rounded-lg px-3 py-1.5 text-center shadow-lg w-max max-w-[min(18rem,calc(100vw-1rem))]">
        <div className="font-semibold whitespace-nowrap">{label}</div>
        {funFact && <div className="text-xs text-gray-300 mt-0.5 text-balance">{funFact}</div>}
      </div>
      <div
        style={shift ? { transform: `translateX(${-shift}px)` } : undefined}
        className="w-2 h-2 bg-gray-900 rotate-45 mx-auto -mt-1"
      />
    </div>
  );
}
