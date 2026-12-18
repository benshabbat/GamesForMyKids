"use client";

import { GameItemCardProps } from "@/lib/types/components/cards";
import { useAudioSettingsStore } from "@/lib/stores/audioSettingsStore";
import AnswerCardFrame from "./AnswerCardFrame";

/** Answer card that shows the item's Hebrew text (a letter) large on its colour; with nikud on, its pointed form. */
export default function LetterGameCard({ item, onClick }: GameItemCardProps) {
  const showNikud = useAudioSettingsStore((s) => s.showNikud);
  const text = showNikud && item.hebrewNikud ? item.hebrewNikud : item.hebrew;

  return (
    <AnswerCardFrame
      item={item}
      onClick={onClick}
      className={`${item.color ?? "bg-blue-500"} border-4 border-white/70 flex items-center justify-center`}
    >
      <span className="text-7xl md:text-8xl font-black text-white leading-none drop-shadow">{text}</span>
    </AnswerCardFrame>
  );
}
