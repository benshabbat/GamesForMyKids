import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const BUGS_INSECTS_CONSTANTS: Record<string, BaseGameItem> = {
  BUTTERFLY: { name: "butterfly", hebrew: "פרפר", hebrewNikud: "פַּרְפַּר", english: "Butterfly", emoji: "🦋", color: "bg-purple-400" },
  LADYBUG: { name: "ladybug", hebrew: "פרת משה רבנו", hebrewNikud: "פָּרַת מֹשֶׁה רַבֵּנוּ", english: "Ladybug", emoji: "🐞", color: "bg-red-500" },
  BEE: { name: "bee", hebrew: "דבורה", hebrewNikud: "דְּבוֹרָה", english: "Bee", emoji: "🐝", color: "bg-yellow-400" },
  ANT: { name: "ant", hebrew: "נמלה", hebrewNikud: "נְמָלָה", english: "Ant", emoji: "🐜", color: "bg-red-700" },
  CATERPILLAR: { name: "caterpillar", hebrew: "זחל", hebrewNikud: "זַחַל", english: "Caterpillar", emoji: "🐛", color: "bg-green-500" },
  GRASSHOPPER: { name: "grasshopper", hebrew: "חגב", hebrewNikud: "חָגָב", english: "Grasshopper", emoji: "🦗", color: "bg-lime-600" },
  SPIDER: { name: "spider", hebrew: "עכביש", hebrewNikud: "עַכָּבִישׁ", english: "Spider", emoji: "🕷️", color: "bg-gray-700" },
  BEETLE: { name: "beetle", hebrew: "חיפושית", hebrewNikud: "חִפּוּשִׁית", english: "Beetle", emoji: "🪲", color: "bg-teal-700" },
  FLY: { name: "fly", hebrew: "זבוב", hebrewNikud: "זְבוּב", english: "Fly", emoji: "🪰", color: "bg-cyan-400" },
  SNAIL: { name: "snail", hebrew: "חילזון", hebrewNikud: "חִלָּזוֹן", english: "Snail", emoji: "🐌", color: "bg-orange-700" },
  SCORPION: { name: "scorpion", hebrew: "עקרב", hebrewNikud: "עַקְרָב", english: "Scorpion", emoji: "🦂", color: "bg-yellow-300" },
  MOSQUITO: { name: "mosquito", hebrew: "יתוש", hebrewNikud: "יַתּוּשׁ", english: "Mosquito", emoji: "🦟", color: "bg-slate-500" },
};

export const BUGS_INSECTS_ITEMS = createItemsList(BUGS_INSECTS_CONSTANTS);
