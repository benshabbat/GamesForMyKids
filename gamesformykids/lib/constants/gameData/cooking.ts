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
  POT: { name: "pot", hebrew: "סיר", hebrewNikud: "סִיר", english: "Pot", emoji: "🍲", color: "bg-gray-600", sound: [440, 550, 660] },
  PAN: { name: "pan", hebrew: "מחבת", hebrewNikud: "מַחֲבַת", english: "Pan", emoji: "🍳", color: "bg-gray-700", sound: [392, 494, 587] },
  KNIFE: { name: "knife", hebrew: "סכין", hebrewNikud: "סַכִּין", english: "Knife", emoji: "🔪", color: "bg-silver-500", sound: [349, 440, 523] },
  FORK: { name: "fork", hebrew: "מזלג", hebrewNikud: "מַזְלֵג", english: "Fork", emoji: "🍴", color: "bg-gray-500", sound: [523, 659, 784] },
  SPOON: { name: "spoon", hebrew: "כף", hebrewNikud: "כַּף", english: "Spoon", emoji: "🥄", color: "bg-gray-400", sound: [294, 370, 440] },
  PLATE: { name: "plate", hebrew: "צלחת", hebrewNikud: "צַלַּחַת", english: "Plate", emoji: "🍽️", color: "bg-white", sound: [330, 415, 494] },
  CUP: { name: "cup", hebrew: "כוס", hebrewNikud: "כּוֹס", english: "Cup", emoji: "🥤", color: "bg-blue-400", sound: [587, 698, 784] },
  BOWL: { name: "bowl", hebrew: "קערה", hebrewNikud: "קְעָרָה", english: "Bowl", emoji: "🥣", color: "bg-blue-300", sound: [196, 247, 294] },
  OVEN: { name: "oven", hebrew: "תנור", hebrewNikud: "תַּנּוּר", english: "Oven", emoji: "🔥", color: "bg-red-600", sound: [659, 831, 988] },
  REFRIGERATOR: { name: "refrigerator", hebrew: "מקרר", hebrewNikud: "מְקָרֵר", english: "Refrigerator", emoji: "🧊", color: "bg-blue-600", sound: [277, 349, 415] },
  MUG: { name: "mug", hebrew: "ספל", hebrewNikud: "סֵפֶל", english: "Mug", emoji: "☕", color: "bg-purple-500", sound: [415, 523, 622] },
  SALT_SHAKER: { name: "salt_shaker", hebrew: "מלחייה", hebrewNikud: "מִלְחִיָּה", english: "Salt Shaker", emoji: "🧂", color: "bg-yellow-700", sound: [220, 277, 330] },
};

// ייצוא רשימות והגדרות
export const KITCHEN_ITEMS = createItemsList(KITCHEN_CONSTANTS);

