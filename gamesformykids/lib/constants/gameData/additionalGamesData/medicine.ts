import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const MEDICINE_CONSTANTS: Record<string, BaseGameItem> = {
  STETHOSCOPE: { name: "stethoscope", hebrew: "סטטוסקופ", hebrewNikud: "סְטֶטוֹסְקוֹפּ", english: "Stethoscope", emoji: "🩺", color: "bg-blue-500" },
  THERMOMETER: { name: "thermometer", hebrew: "מד חום", hebrewNikud: "מַד חֹם", english: "Thermometer", emoji: "🌡️", color: "bg-red-500" },
  BANDAGE: { name: "bandage", hebrew: "תחבושת", hebrewNikud: "תַּחְבֹּשֶׁת", english: "Bandage", emoji: "🩹", color: "bg-pink-300" },
  SYRINGE: { name: "syringe", hebrew: "מזרק", hebrewNikud: "מַזְרֵק", english: "Syringe", emoji: "💉", color: "bg-gray-500" },
  PILLS: { name: "pills", hebrew: "כדורים", hebrewNikud: "כַּדּוּרִים", english: "Pills", emoji: "💊", color: "bg-purple-500" },
  MASK: { name: "mask", hebrew: "מסכה", hebrewNikud: "מַסֵּכָה", english: "Mask", emoji: "😷", color: "bg-white" },
  DOCTOR: { name: "doctor", hebrew: "רופא", hebrewNikud: "רוֹפֵא", english: "Doctor", emoji: "👨‍⚕️", color: "bg-blue-600" },
  HOSPITAL: { name: "hospital", hebrew: "בית חולים", hebrewNikud: "בֵּית חוֹלִים", english: "Hospital", emoji: "🏥", color: "bg-blue-700" },
};

export const MEDICINE_ITEMS = createItemsList(MEDICINE_CONSTANTS);
