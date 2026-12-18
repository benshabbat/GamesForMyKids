import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList, createPronunciationDictionary } from "@/lib/constants/core";

export const HOUSE_CONSTANTS: Record<string, BaseGameItem> = {
  CHAIR: { name: "chair", hebrew: "כיסא", hebrewNikud: "כִּיסֵּא", english: "Chair", emoji: "🪑", color: "bg-amber-700", sound: [440, 550, 660] },
  DOOR: { name: "door", hebrew: "דלת", hebrewNikud: "דֶּלֶת", english: "Door", emoji: "🚪", color: "bg-amber-600", sound: [392, 494, 587] },
  BED: { name: "bed", hebrew: "מיטה", hebrewNikud: "מִיטָּה", english: "Bed", emoji: "🛏️", color: "bg-blue-500", sound: [349, 440, 523] },
  SOFA: { name: "sofa", hebrew: "ספה", hebrewNikud: "סַפָּה", english: "Sofa", emoji: "🛋️", color: "bg-red-500", sound: [330, 415, 494] },
  LIGHT_BULB: { name: "light-bulb", hebrew: "נורה", hebrewNikud: "נוּרָה", english: "Light Bulb", emoji: "💡", color: "bg-yellow-500", sound: [294, 370, 440] },
};

export const ALL_HOUSE_ITEMS = createItemsList(HOUSE_CONSTANTS);
export const HOUSE_HEBREW_PRONUNCIATIONS = createPronunciationDictionary(HOUSE_CONSTANTS);
