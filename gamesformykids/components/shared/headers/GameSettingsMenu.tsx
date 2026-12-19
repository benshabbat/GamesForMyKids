"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useEscapeKey } from "@/hooks/shared/useEscapeKey";

export interface GameSettingsItem {
  key: string;
  /** Short caption under the toggle; the toggle keeps its own aria-label. */
  caption: string;
  control: ReactNode;
}

/**
 * One ⚙️ button that opens the game's display/audio toggles with captions,
 * instead of a row of unlabeled icons that pushed the cards below the fold.
 */
export default function GameSettingsMenu({ items }: { items: GameSettingsItem[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  // Esc closes the menu (capture phase, so it doesn't also trigger "Esc = home").
  useEscapeKey(() => setOpen(false), open);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="הגדרות משחק"
        className={`min-h-11 min-w-11 px-3 rounded-xl border-2 font-bold text-base shadow transition-[transform,background-color] duration-150 select-none active:scale-95 ${
          open
            ? "bg-gray-800 text-white border-gray-900"
            : "bg-white/90 text-gray-700 border-gray-300 hover:bg-white"
        }`}
      >
        ⚙️
      </button>
      {open && (
        <div
          id={panelId}
          role="group"
          aria-label="הגדרות משחק"
          className="absolute end-0 top-full mt-2 z-40 w-64 rounded-2xl bg-white p-3 shadow-2xl ring-1 ring-black/10"
        >
          <div className="grid grid-cols-3 gap-x-2 gap-y-3">
            {items.map(({ key, caption, control }) => (
              <div key={key} className="flex flex-col items-center gap-1">
                {control}
                <span className="text-xs font-medium text-gray-700 text-center leading-tight" aria-hidden="true">
                  {caption}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
