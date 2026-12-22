import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const BIRDS_CONSTANTS: Record<string, BaseGameItem> = {
  EAGLE: { name: "eagle", hebrew: "נשר", hebrewNikud: "נֶשֶׁר", english: "Eagle", emoji: "🦅", color: "bg-amber-700" },
  OWL: { name: "owl", hebrew: "ינשוף", hebrewNikud: "יַנְשׁוּף", english: "Owl", emoji: "🦉", color: "bg-amber-800" },
  PARROT: { name: "parrot", hebrew: "תוכי", hebrewNikud: "תֻּכִּי", english: "Parrot", emoji: "🦜", color: "bg-green-500" },
  PENGUIN: { name: "penguin", hebrew: "פינגווין", hebrewNikud: "פִּינְגְּוִין", english: "Penguin", emoji: "🐧", color: "bg-slate-700" },
  FLAMINGO: { name: "flamingo", hebrew: "פלמינגו", hebrewNikud: "פְּלָמִינְגוֹ", english: "Flamingo", emoji: "🦩", color: "bg-pink-400" },
  PEACOCK: { name: "peacock", hebrew: "טווס", hebrewNikud: "טַוָּס", english: "Peacock", emoji: "🦚", color: "bg-teal-500" },
  DUCK: { name: "duck", hebrew: "ברווז", hebrewNikud: "בַּרְוָז", english: "Duck", emoji: "🦆", color: "bg-yellow-500" },
  ROOSTER: { name: "rooster", hebrew: "תרנגול", hebrewNikud: "תַּרְנְגוֹל", english: "Rooster", emoji: "🐓", color: "bg-red-500" },
  SWAN: { name: "swan", hebrew: "ברבור", hebrewNikud: "בַּרְבּוּר", english: "Swan", emoji: "🦢", color: "bg-white" },
  TURKEY: { name: "turkey", hebrew: "תרנגול הודו", hebrewNikud: "תַּרְנְגוֹל הוֹדּוּ", english: "Turkey", emoji: "🦃", color: "bg-orange-500" },
  CHICK: { name: "chick", hebrew: "אפרוח", hebrewNikud: "אֶפְרוֹחַ", english: "Chick", emoji: "🐤", color: "bg-emerald-500" },
  DOVE: { name: "dove", hebrew: "יונה", hebrewNikud: "יוֹנָה", english: "Dove", emoji: "🕊️", color: "bg-sky-400" },
};

export const BIRDS_ITEMS = createItemsList(BIRDS_CONSTANTS);
