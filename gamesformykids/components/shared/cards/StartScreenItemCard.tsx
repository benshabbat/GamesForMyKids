"use client";

import { Volume2 } from "lucide-react";
import type { BaseGameItem } from "@/lib/types";
import { useAudioSettingsStore } from "@/lib/stores/audioSettingsStore";

interface StartScreenItemCardProps {
  item: BaseGameItem;
  onClick: () => void;
  showSoundIcon: boolean;
}

/** Round item preview on a card game's start screen: the emoji above the Hebrew name. */
export default function StartScreenItemCard({ item, onClick, showSoundIcon }: StartScreenItemCardProps) {
  const showNikud = useAudioSettingsStore((s) => s.showNikud);
  const hebrew = showNikud && item.hebrewNikud ? item.hebrewNikud : item.hebrew;

  return (
    <button
      type="button"
      className={`
        w-20 h-20 text-base rounded-full
        shadow-lg ${item.color ?? "bg-blue-500"} text-white border-4 border-white/70
        transform hover:scale-110
        transition-[transform,box-shadow] duration-300 cursor-pointer
        flex flex-col items-center justify-center p-2
      `}
      onClick={onClick}
      aria-label={hebrew || undefined}
    >
      <div className="mb-1">
        <span className="text-3xl">{item.emoji || "🎯"}</span>
      </div>
      {/* The card colour comes from the item (pastels, yellows, greys…), so the name
          sits on its own light pill to stay readable whatever the colour is. */}
      <div className="font-bold text-center leading-tight rounded-full bg-white/85 px-1 text-gray-900">
        {hebrew}
      </div>
      {showSoundIcon && <Volume2 className="w-3 h-3 opacity-70 mt-1" aria-hidden="true" />}
    </button>
  );
}
