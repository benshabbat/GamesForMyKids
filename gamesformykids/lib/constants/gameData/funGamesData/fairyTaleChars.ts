import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const FAIRY_TALE_CHARS_CONSTANTS: Record<string, BaseGameItem> = {
  PRINCESS: { name: "princess", hebrew: "נסיכה", hebrewNikud: "נְסִיכָה", english: "Princess", emoji: "👸", color: "bg-pink-500" },
  PRINCE: { name: "prince", hebrew: "נסיך", hebrewNikud: "נָסִיךְ", english: "Prince", emoji: "🤴", color: "bg-blue-500" },
  DRAGON: { name: "dragon", hebrew: "דרקון", hebrewNikud: "דְּרָקוֹן", english: "Dragon", emoji: "🐉", color: "bg-red-600" },
  WITCH: { name: "witch", hebrew: "מכשפה", hebrewNikud: "מְכַשֵּׁפָה", english: "Witch", emoji: "🧙‍♀️", color: "bg-purple-700" },
  WIZARD: { name: "wizard", hebrew: "קוסם", hebrewNikud: "קוֹסֵם", english: "Wizard", emoji: "🪄", color: "bg-indigo-700" },
  FAIRY: { name: "fairy", hebrew: "פיה", hebrewNikud: "פֵּיָה", english: "Fairy", emoji: "🧚", color: "bg-pink-300" },
  UNICORN: { name: "unicorn", hebrew: "חד קרן", hebrewNikud: "חַד קֶרֶן", english: "Unicorn", emoji: "🦄", color: "bg-gradient-to-br from-pink-400 to-purple-400" },
  WOLF: { name: "wolf", hebrew: "זאב", hebrewNikud: "זְאֵב", english: "Wolf", emoji: "🐺", color: "bg-green-700" },
  ELF: { name: "elf", hebrew: "שדון", hebrewNikud: "שֵׁדוֹן", english: "Elf", emoji: "🧝", color: "bg-emerald-500" },
  MERMAID: { name: "mermaid", hebrew: "בת ים", hebrewNikud: "בַּת יָם", english: "Mermaid", emoji: "🧜", color: "bg-cyan-500" },
  KNIGHT: { name: "knight", hebrew: "אביר", hebrewNikud: "אַבִּיר", english: "Knight", emoji: "⚔️", color: "bg-gray-600" },
  GENIE: { name: "genie", hebrew: "ג'יני", hebrewNikud: "גִ'ינִי", english: "Genie", emoji: "🧞", color: "bg-blue-600" },
};

export const FAIRY_TALE_CHARS_ITEMS = createItemsList(FAIRY_TALE_CHARS_CONSTANTS);
