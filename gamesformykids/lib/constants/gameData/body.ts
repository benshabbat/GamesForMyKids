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
  HEAD: { name: "head", hebrew: "ראש", hebrewNikud: "רֹאשׁ", english: "Head", emoji: "🗣️", color: "bg-pink-400", sound: [440, 550, 660] },
  FACE: { name: "face", hebrew: "פנים", hebrewNikud: "פָּנִים", english: "Face", emoji: "😊", color: "bg-yellow-400", sound: [392, 494, 587] },
  EYE: { name: "eye", hebrew: "עין", hebrewNikud: "עַיִן", english: "Eye", emoji: "👁️", color: "bg-blue-500", sound: [349, 440, 523] },
  NOSE: { name: "nose", hebrew: "אף", hebrewNikud: "אַף", english: "Nose", emoji: "👃", color: "bg-pink-300", sound: [523, 659, 784] },
  MOUTH: { name: "mouth", hebrew: "פה", hebrewNikud: "פֶּה", english: "Mouth", emoji: "👄", color: "bg-red-400", sound: [294, 370, 440] },
  EAR: { name: "ear", hebrew: "אוזן", hebrewNikud: "אֹזֶן", english: "Ear", emoji: "👂", color: "bg-orange-400", sound: [330, 415, 494] },
  HAIR: { name: "hair", hebrew: "שיער", hebrewNikud: "שֵׂעָר", english: "Hair", emoji: "💇", color: "bg-yellow-600", sound: [587, 698, 784] },
  NECK: { name: "neck", hebrew: "צוואר", hebrewNikud: "צַוָּאר", english: "Neck", emoji: "🦒", color: "bg-brown-400", sound: [196, 247, 294] },
  SHOULDER: { name: "shoulder", hebrew: "כתף", hebrewNikud: "כָּתֵף", english: "Shoulder", emoji: "🤷", color: "bg-gray-500", sound: [659, 831, 988] },
  ARM: { name: "arm", hebrew: "זרוע", hebrewNikud: "זְרוֹעַ", english: "Arm", emoji: "💪", color: "bg-orange-500", sound: [277, 349, 415] },
  HAND: { name: "hand", hebrew: "יד", hebrewNikud: "יָד", english: "Hand", emoji: "✋", color: "bg-yellow-500", sound: [415, 523, 622] },
  FINGER: { name: "finger", hebrew: "אצבע", hebrewNikud: "אֶצְבַּע", english: "Finger", emoji: "👆", color: "bg-pink-500", sound: [220, 277, 330] },
  CHEST: { name: "chest", hebrew: "חזה", hebrewNikud: "חָזֶה", english: "Chest", emoji: "🫁", color: "bg-red-300", sound: [311, 392, 466] },
  TOOTH: { name: "tooth", hebrew: "שן", hebrewNikud: "שֵׁן", english: "Tooth", emoji: "🦷", color: "bg-green-400", sound: [247, 311, 370] },
  STOMACH: { name: "stomach", hebrew: "בטן", hebrewNikud: "בֶּטֶן", english: "Stomach", emoji: "🤰", color: "bg-yellow-300", sound: [466, 587, 698] },
  LEG: { name: "leg", hebrew: "רגל", hebrewNikud: "רֶגֶל", english: "Leg", emoji: "🦵", color: "bg-blue-400", sound: [185, 233, 277] },
  TONGUE: { name: "tongue", hebrew: "לשון", hebrewNikud: "לָשׁוֹן", english: "Tongue", emoji: "👅", color: "bg-gray-400", sound: [698, 831, 932] },
  FOOT: { name: "foot", hebrew: "כף רגל", hebrewNikud: "כַּף רֶגֶל", english: "Foot", emoji: "🦶", color: "bg-brown-500", sound: [156, 196, 233] },
  BRAIN: { name: "brain", hebrew: "מוח", hebrewNikud: "מוֹחַ", english: "Brain", emoji: "🧠", color: "bg-pink-600", sound: [831, 988, 1175] },
};

// ייצוא רשימות והגדרות
export const BODY_PARTS_ITEMS = createItemsList(BODY_PARTS_CONSTANTS);

