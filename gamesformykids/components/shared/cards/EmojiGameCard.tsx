"use client";

import { GameItemCardProps } from "@/lib/types/components/cards";
import { useAudioSettingsStore } from "@/lib/stores/audioSettingsStore";

/**
 * Default in-game answer card: the item's emoji (and digit) on the item's colour.
 * The Hebrew name is NOT shown — the child must recognise the visual, not read
 * the text — but it stays the button's accessible name.
 */
export default function EmojiGameCard({ item, onClick }: GameItemCardProps) {
  const showNikud = useAudioSettingsStore((s) => s.showNikud);
  const showEnglish = useAudioSettingsStore((s) => s.showEnglish);

  const hebrew = showNikud && item.hebrewNikud ? item.hebrewNikud : item.hebrew;
  // For number items the emoji is a keycap glyph of the same digit (e.g. "1️⃣") — only show once
  const digitIsSameAsEmoji =
    !!item.emoji && !!item.digit && item.emoji.replace(/[\uFE0F\u20E3]/g, "") === item.digit;
  // Emoji and digit stacked in one square card: both shrink so neither is clipped.
  const showsBoth = !!item.emoji && !!item.digit && !digitIsSameAsEmoji;
  // White text by default; a light item colour (e.g. a gold coin) brings its own text colour in item.color.
  const textColor = /(?:^|\s)text-/.test(item.color ?? "") ? "" : "text-white";

  return (
    <button
      type="button"
      onClick={() => onClick(item)}
      aria-label={hebrew || undefined}
      className={`
        w-full aspect-square rounded-xl
        cursor-pointer transition-[transform,box-shadow] duration-300 transform
        hover:scale-110 shadow-lg hover:shadow-2xl
        ${item.color || "bg-blue-500"}
        border-4 border-white/70
        relative overflow-hidden
      `}
    >
      <div className={`w-full h-full flex flex-col items-center justify-center relative z-10 ${textColor}`}>
        {item.emoji && <div className={showsBoth ? "text-4xl md:text-6xl mb-1 leading-none" : "text-6xl md:text-8xl mb-2"}>{item.emoji}</div>}

        {item.digit && !digitIsSameAsEmoji && (
          <div className={showsBoth ? "text-3xl md:text-5xl font-bold leading-none" : "text-6xl md:text-8xl font-bold mb-2"}>{item.digit}</div>
        )}

        {showEnglish && item.english && (
          <div className="text-lg md:text-xl font-semibold mt-1" dir="ltr">
            {item.english}
          </div>
        )}
      </div>
    </button>
  );
}
