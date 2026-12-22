import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const CAMPING_CONSTANTS: Record<string, BaseGameItem> = {
  TENT: { name: "tent", hebrew: "אוהל", hebrewNikud: "אֹהֶל", english: "Tent", emoji: "⛺", color: "bg-green-600" },
  CAMPFIRE: { name: "campfire", hebrew: "מדורה", hebrewNikud: "מְדוּרָה", english: "Campfire", emoji: "🔥", color: "bg-orange-500" },
  BACKPACK: { name: "backpack", hebrew: "תרמיל", hebrewNikud: "תַּרְמִיל", english: "Backpack", emoji: "🎒", color: "bg-amber-700" },
  FLASHLIGHT: { name: "flashlight", hebrew: "פנס", hebrewNikud: "פָּנָס", english: "Flashlight", emoji: "🔦", color: "bg-yellow-400" },
  COMPASS: { name: "compass", hebrew: "מצפן", hebrewNikud: "מַצְפֵּן", english: "Compass", emoji: "🧭", color: "bg-red-500" },
  TELESCOPE: { name: "telescope", hebrew: "טלסקופ", hebrewNikud: "טֶלֶסְקוֹפּ", english: "Telescope", emoji: "🔭", color: "bg-gray-700" },
  HAT: { name: "hat", hebrew: "כובע", hebrewNikud: "כּוֹבַע", english: "Hat", emoji: "🧢", color: "bg-cyan-600" },
  MAP: { name: "map", hebrew: "מפה", hebrewNikud: "מַפָּה", english: "Map", emoji: "🗺️", color: "bg-amber-400" },
  HIKING_BOOTS: { name: "hiking-boots", hebrew: "נעלי הליכה", hebrewNikud: "נַעֲלֵי הֲלִיכָה", english: "Hiking Boots", emoji: "🥾", color: "bg-amber-800" },
  FISHING_ROD: { name: "fishing-rod", hebrew: "חכה", hebrewNikud: "חַכָּה", english: "Fishing Rod", emoji: "🎣", color: "bg-teal-600" },
  NATURE_BOOK: { name: "nature-book", hebrew: "ספר טבע", hebrewNikud: "סֵפֶר טֶבַע", english: "Nature Book", emoji: "📚", color: "bg-green-500" },
};

export const CAMPING_ITEMS = createItemsList(CAMPING_CONSTANTS);
