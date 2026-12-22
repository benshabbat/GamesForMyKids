/**
 * נתוני המשחקים - בישול ומטבח
 */

import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

/**
 * ===============================================
 * נתוני כלי מטבח
 * ===============================================
 */
const KITCHEN_CONSTANTS: Record<string, BaseGameItem> = {
  POT: { name: "pot", hebrew: "סיר", hebrewNikud: "סִיר", english: "Pot", emoji: "🍲", color: "bg-gray-600" },
  PAN: { name: "pan", hebrew: "מחבת", hebrewNikud: "מַחֲבַת", english: "Pan", emoji: "🍳", color: "bg-gray-700" },
  KNIFE: { name: "knife", hebrew: "סכין", hebrewNikud: "סַכִּין", english: "Knife", emoji: "🔪", color: "bg-slate-500" },
  SPOON: { name: "spoon", hebrew: "כף", hebrewNikud: "כַּף", english: "Spoon", emoji: "🥄", color: "bg-gray-400" },
  PLATE: { name: "plate", hebrew: "צלחת", hebrewNikud: "צַלַּחַת", english: "Plate", emoji: "🍽️", color: "bg-white" },
  CUP: { name: "cup", hebrew: "כוס", hebrewNikud: "כּוֹס", english: "Cup", emoji: "🥤", color: "bg-blue-400" },
  BOWL: { name: "bowl", hebrew: "קערה", hebrewNikud: "קְעָרָה", english: "Bowl", emoji: "🥣", color: "bg-blue-300" },
  MUG: { name: "mug", hebrew: "ספל", hebrewNikud: "סֵפֶל", english: "Mug", emoji: "☕", color: "bg-purple-500" },
  TEAPOT: { name: "teapot", hebrew: "קומקום", hebrewNikud: "קֻמְקוּם", english: "Teapot", emoji: "🫖", color: "bg-red-600" },
  SPONGE: { name: "sponge", hebrew: "ספוג", hebrewNikud: "סְפוֹג", english: "Sponge", emoji: "🧽", color: "bg-blue-600" },
  SALT_SHAKER: { name: "salt_shaker", hebrew: "מלחייה", hebrewNikud: "מִלְחִיָּה", english: "Salt Shaker", emoji: "🧂", color: "bg-yellow-700" },
};

// ייצוא רשימות והגדרות
export const KITCHEN_ITEMS = createItemsList(KITCHEN_CONSTANTS);

