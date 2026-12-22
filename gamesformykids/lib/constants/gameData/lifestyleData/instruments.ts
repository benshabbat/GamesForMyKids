import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const INSTRUMENT_CONSTANTS: Record<string, BaseGameItem> = {
  PIANO: { name: "piano", hebrew: "פסנתר", hebrewNikud: "פְּסַנְתֵּר", english: "Piano", emoji: "🎹", color: "bg-black" },
  GUITAR: { name: "guitar", hebrew: "גיטרה", hebrewNikud: "גִּיטָרָה", english: "Guitar", emoji: "🎸", color: "bg-amber-600" },
  VIOLIN: { name: "violin", hebrew: "כינור", hebrewNikud: "כִּנּוֹר", english: "Violin", emoji: "🎻", color: "bg-amber-800" },
  DRUMS: { name: "drums", hebrew: "תופים", hebrewNikud: "תֻּפִּים", english: "Drums", emoji: "🥁", color: "bg-red-600" },
  TRUMPET: { name: "trumpet", hebrew: "חצוצרה", hebrewNikud: "חֲצוֹצְרָה", english: "Trumpet", emoji: "🎺", color: "bg-yellow-500" },
  SAXOPHONE: { name: "saxophone", hebrew: "סקסופון", hebrewNikud: "סַקְסוֹפוֹן", english: "Saxophone", emoji: "🎷", color: "bg-gray-400" },
};

export const ALL_INSTRUMENTS = createItemsList(INSTRUMENT_CONSTANTS);
