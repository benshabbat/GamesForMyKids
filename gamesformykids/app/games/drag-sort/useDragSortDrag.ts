'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { useDragSortStore } from './dragSortStore';
import type { DragItem } from './dragSortData';
import { speakHebrew } from '@/lib/utils/speech/speaker';
import { useTimeout } from '@/hooks/shared/useTimeout';

const TOAST_MS = 1000;

type DragState = { item: DragItem; x: number; y: number };
type Toast = { text: string; ok: boolean };

export function useDragSortDrag() {
  const { currentLevel, placeItem } = useDragSortStore();

  const [drag, setDrag] = useState<DragState | null>(null);
  const [hoverZone, setHoverZone] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);

  const dragRef = useRef<DragState | null>(null);
  const hoverZoneRef = useRef<string | null>(null);
  const zoneRefs = useRef<Record<string, HTMLElement | null>>({});
  const ghostRef = useRef<HTMLDivElement>(null);
  // One owned timer: a new toast replaces the old one's timer (instead of the old timer hiding
  // the new toast early), and nothing fires after the player leaves.
  const toastTimer = useTimeout();

  // Keep refs in sync
  useEffect(() => { dragRef.current = drag; }, [drag]);
  useEffect(() => { hoverZoneRef.current = hoverZone; }, [hoverZone]);

  const showToast = useCallback((text: string, ok: boolean) => {
    setToast({ text, ok });
    toastTimer.set(() => setToast(null), TOAST_MS);
  }, [toastTimer]);

  // Document-level pointer listeners while dragging
  useEffect(() => {
    if (!drag) return;

    const findZone = (x: number, y: number): string | null =>
      Object.entries(zoneRefs.current).find(([, el]) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      })?.[0] ?? null;

    const onMove = (e: PointerEvent) => {
      // Update ghost directly (no re-render)
      if (ghostRef.current) {
        ghostRef.current.style.left = `${e.clientX - 44}px`;
        ghostRef.current.style.top = `${e.clientY - 44}px`;
      }
      const zone = findZone(e.clientX, e.clientY);
      if (zone !== hoverZoneRef.current) {
        hoverZoneRef.current = zone;
        setHoverZone(zone);
      }
    };

    const onUp = (e: PointerEvent) => {
      const currentDrag = dragRef.current;
      if (!currentDrag) { setDrag(null); return; }
      const zone = findZone(e.clientX, e.clientY);
      if (zone) {
        const ok = placeItem(currentDrag.item.id, zone);
        const cat = currentLevel?.categories.find(c => c.id === zone);
        showToast(ok ? `✅ ${currentDrag.item.label} — ${cat?.label}!` : '❌ נסה שוב!', ok);
        if (ok) speakHebrew(`כָּל הַכָּבוֹד! ${currentDrag.item.label}`, { interrupt: true });
      }
      setDrag(null);
      hoverZoneRef.current = null;
      setHoverZone(null);
    };

    // The browser can cancel a touch (e.g. a system gesture); drop the item instead of leaving
    // the ghost stuck to the screen.
    const onCancel = () => {
      setDrag(null);
      hoverZoneRef.current = null;
      setHoverZone(null);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onCancel);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onCancel);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drag?.item.id]);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>, item: DragItem) => {
    e.preventDefault();
    speakHebrew(item.label, { interrupt: true });
    setDrag({ item, x: e.clientX - 44, y: e.clientY - 44 });
  }, []);

  return { drag, hoverZone, toast, zoneRefs, ghostRef, handlePointerDown };
}
