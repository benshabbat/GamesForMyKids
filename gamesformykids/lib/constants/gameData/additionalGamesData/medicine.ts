import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList, createPronunciationDictionary, DEFAULT_GAME_CONFIG } from "@/lib/constants/core";

export const MEDICINE_CONSTANTS: Record<string, BaseGameItem> = {
  STETHOSCOPE: { name: "stethoscope", hebrew: "סטטוסקופ", hebrewNikud: "סְטֶטוֹסְקוֹפּ", english: "Stethoscope", emoji: "🩺", color: "bg-blue-500", sound: [440, 550, 660] },
  THERMOMETER: { name: "thermometer", hebrew: "מד חום", hebrewNikud: "מַד חֹם", english: "Thermometer", emoji: "🌡️", color: "bg-red-500", sound: [392, 494, 587] },
  BANDAGE: { name: "bandage", hebrew: "תחבושת", hebrewNikud: "תַּחְבֹּשֶׁת", english: "Bandage", emoji: "🩹", color: "bg-pink-300", sound: [349, 440, 523] },
  SYRINGE: { name: "syringe", hebrew: "מזרק", hebrewNikud: "מַזְרֵק", english: "Syringe", emoji: "💉", color: "bg-gray-500", sound: [294, 370, 440] },
  PILLS: { name: "pills", hebrew: "כדורים", hebrewNikud: "כַּדּוּרִים", english: "Pills", emoji: "💊", color: "bg-purple-500", sound: [330, 415, 494] },
  MASK: { name: "mask", hebrew: "מסכה", hebrewNikud: "מַסֵּכָה", english: "Mask", emoji: "😷", color: "bg-white", sound: [523, 659, 784] },
  DOCTOR: { name: "doctor", hebrew: "רופא", hebrewNikud: "רוֹפֵא", english: "Doctor", emoji: "👨‍⚕️", color: "bg-blue-600", sound: [587, 698, 831] },
  HOSPITAL: { name: "hospital", hebrew: "בית חולים", hebrewNikud: "בֵּית חוֹלִים", english: "Hospital", emoji: "🏥", color: "bg-blue-700", sound: [277, 349, 415] },
};

export const MEDICINE_ITEMS = createItemsList(MEDICINE_CONSTANTS);
export const MEDICINE_PRONUNCIATIONS = createPronunciationDictionary(MEDICINE_CONSTANTS);
export const MEDICINE_CONFIG = {
  ...DEFAULT_GAME_CONFIG,
  title: "משחק מרקחת ותרופות",
  subTitle: "הכר כלי רפואה ומתן עזרה ראשונה!",
  description: "למד על כלי רפואה בסיסיים ואיך לתת עזרה ראשונה!",
  instructions: "לחץ על הכלי הרפואי הנכון כשאתה שומע את השם שלו",
};
