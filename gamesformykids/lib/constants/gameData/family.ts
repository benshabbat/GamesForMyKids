/**
 * נתוני המשחקים - בני משפחה ויחסי משפחה
 */

import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

/**
 * ===============================================
 * נתוני בני משפחה
 * ===============================================
 */
const FAMILY_CONSTANTS: Record<string, BaseGameItem> = {
  FATHER: { name: "father", hebrew: "אבא", hebrewNikud: "אַבָּא", english: "Father", emoji: "👨", color: "bg-blue-500", sound: [440, 550, 660] },
  MOTHER: { name: "mother", hebrew: "אמא", hebrewNikud: "אִמָּא", english: "Mother", emoji: "👩", color: "bg-pink-500", sound: [392, 494, 587] },
  BROTHER: { name: "brother", hebrew: "אח", hebrewNikud: "אָח", english: "Brother", emoji: "👦", color: "bg-green-500", sound: [294, 370, 440] },
  SISTER: { name: "sister", hebrew: "אחות", hebrewNikud: "אָחוֹת", english: "Sister", emoji: "👧", color: "bg-purple-500", sound: [330, 415, 494] },
  GRANDFATHER: { name: "grandfather", hebrew: "סבא", hebrewNikud: "סַבָּא", english: "Grandfather", emoji: "👴", color: "bg-gray-500", sound: [587, 698, 784] },
  GRANDMOTHER: { name: "grandmother", hebrew: "סבתא", hebrewNikud: "סַבְתָּא", english: "Grandmother", emoji: "👵", color: "bg-gray-400", sound: [196, 247, 294] },
  BABY: { name: "baby", hebrew: "תינוק", hebrewNikud: "תִּינוֹק", english: "Baby", emoji: "👶", color: "bg-pink-300", sound: [311, 392, 466] },
  FAMILY: { name: "family", hebrew: "משפחה", hebrewNikud: "מִשְׁפָּחָה", english: "Family", emoji: "👨‍👩‍👧‍👦", color: "bg-red-400", sound: [247, 311, 370] },
};

// ייצוא רשימות והגדרות
export const FAMILY_ITEMS = createItemsList(FAMILY_CONSTANTS);

