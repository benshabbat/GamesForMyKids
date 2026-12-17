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
  SON: { name: "son", hebrew: "בן", hebrewNikud: "בֵּן", english: "Son", emoji: "👦", color: "bg-blue-400", sound: [349, 440, 523] },
  DAUGHTER: { name: "daughter", hebrew: "בת", hebrewNikud: "בַּת", english: "Daughter", emoji: "👧", color: "bg-pink-400", sound: [523, 659, 784] },
  BROTHER: { name: "brother", hebrew: "אח", hebrewNikud: "אָח", english: "Brother", emoji: "👦", color: "bg-green-500", sound: [294, 370, 440] },
  SISTER: { name: "sister", hebrew: "אחות", hebrewNikud: "אָחוֹת", english: "Sister", emoji: "👧", color: "bg-purple-500", sound: [330, 415, 494] },
  GRANDFATHER: { name: "grandfather", hebrew: "סבא", hebrewNikud: "סַבָּא", english: "Grandfather", emoji: "👴", color: "bg-gray-500", sound: [587, 698, 784] },
  GRANDMOTHER: { name: "grandmother", hebrew: "סבתא", hebrewNikud: "סָבְתָא", english: "Grandmother", emoji: "👵", color: "bg-gray-400", sound: [196, 247, 294] },
  UNCLE: { name: "uncle", hebrew: "דוד", hebrewNikud: "דּוֹד", english: "Uncle", emoji: "👨", color: "bg-orange-500", sound: [659, 831, 988] },
  AUNT: { name: "aunt", hebrew: "דודה", hebrewNikud: "דּוֹדָה", english: "Aunt", emoji: "👩", color: "bg-orange-400", sound: [277, 349, 415] },
  COUSIN_MALE: { name: "cousin_male", hebrew: "בן דוד", hebrewNikud: "בֶּן דּוֹד", english: "Male Cousin", emoji: "👦", color: "bg-yellow-500", sound: [415, 523, 622] },
  COUSIN_FEMALE: { name: "cousin_female", hebrew: "בת דודה", hebrewNikud: "בַּת דּוֹדָה", english: "Female Cousin", emoji: "👧", color: "bg-yellow-400", sound: [220, 277, 330] },
  BABY: { name: "baby", hebrew: "תינוק", hebrewNikud: "תִּינוֹק", english: "Baby", emoji: "👶", color: "bg-pink-300", sound: [311, 392, 466] },
  FAMILY: { name: "family", hebrew: "משפחה", hebrewNikud: "מִשְׁפָּחָה", english: "Family", emoji: "👨‍👩‍👧‍👦", color: "bg-red-400", sound: [247, 311, 370] },
};

// ייצוא רשימות והגדרות
export const FAMILY_ITEMS = createItemsList(FAMILY_CONSTANTS);

