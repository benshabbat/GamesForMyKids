/**
 * נתוני המשחקים - חלקי הגוף
 */

import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

/**
 * ===============================================
 * נתוני חלקי הגוף הבסיסיים
 * ===============================================
 */
const BODY_PARTS_CONSTANTS: Record<string, BaseGameItem> = {
  HEAD: { name: "head", hebrew: "ראש", hebrewNikud: "רֹאשׁ", english: "Head", emoji: "🗣️", color: "bg-pink-400" },
  FACE: { name: "face", hebrew: "פנים", hebrewNikud: "פָּנִים", english: "Face", emoji: "😊", color: "bg-yellow-400" },
  EYE: { name: "eye", hebrew: "עין", hebrewNikud: "עַיִן", english: "Eye", emoji: "👁️", color: "bg-blue-500" },
  NOSE: { name: "nose", hebrew: "אף", hebrewNikud: "אַף", english: "Nose", emoji: "👃", color: "bg-pink-300" },
  MOUTH: { name: "mouth", hebrew: "פה", hebrewNikud: "פֶּה", english: "Mouth", emoji: "👄", color: "bg-red-400" },
  EAR: { name: "ear", hebrew: "אוזן", hebrewNikud: "אֹזֶן", english: "Ear", emoji: "👂", color: "bg-orange-400" },
  HAIR: { name: "hair", hebrew: "שיער", hebrewNikud: "שֵׂעָר", english: "Hair", emoji: "💇", color: "bg-yellow-600" },
  ARM: { name: "arm", hebrew: "זרוע", hebrewNikud: "זְרוֹעַ", english: "Arm", emoji: "💪", color: "bg-orange-500" },
  HAND: { name: "hand", hebrew: "יד", hebrewNikud: "יָד", english: "Hand", emoji: "✋", color: "bg-yellow-500" },
  FINGER: { name: "finger", hebrew: "אצבע", hebrewNikud: "אֶצְבַּע", english: "Finger", emoji: "👆", color: "bg-pink-500" },
  LUNGS: { name: "lungs", hebrew: "ריאות", hebrewNikud: "רֵאוֹת", english: "Lungs", emoji: "🫁", color: "bg-red-300" },
  TOOTH: { name: "tooth", hebrew: "שן", hebrewNikud: "שֵׁן", english: "Tooth", emoji: "🦷", color: "bg-green-400" },
  LEG: { name: "leg", hebrew: "רגל", hebrewNikud: "רֶגֶל", english: "Leg", emoji: "🦵", color: "bg-blue-400" },
  TONGUE: { name: "tongue", hebrew: "לשון", hebrewNikud: "לָשׁוֹן", english: "Tongue", emoji: "👅", color: "bg-gray-400" },
  FOOT: { name: "foot", hebrew: "כף רגל", hebrewNikud: "כַּף רֶגֶל", english: "Foot", emoji: "🦶", color: "bg-amber-700" },
  BRAIN: { name: "brain", hebrew: "מוח", hebrewNikud: "מוֹחַ", english: "Brain", emoji: "🧠", color: "bg-pink-600" },
};

// ייצוא רשימות והגדרות
export const BODY_PARTS_ITEMS = createItemsList(BODY_PARTS_CONSTANTS);

