import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const SMELL_TASTE_CONSTANTS: Record<string, BaseGameItem> = {
  SWEET: { name: "sweet", hebrew: "מתוק", hebrewNikud: "מָתוֹק", english: "Sweet", emoji: "🍯", color: "bg-yellow-400" },
  SOUR: { name: "sour", hebrew: "חמוץ", hebrewNikud: "חָמוּץ", english: "Sour", emoji: "🍋", color: "bg-yellow-500" },
  SALTY: { name: "salty", hebrew: "מלוח", hebrewNikud: "מָלוּחַ", english: "Salty", emoji: "🧂", color: "bg-gray-400" },
  BITTER: { name: "bitter", hebrew: "מר", hebrewNikud: "מַר", english: "Bitter", emoji: "☕", color: "bg-amber-800" },
  SPICY: { name: "spicy", hebrew: "חריף", hebrewNikud: "חָרִיף", english: "Spicy", emoji: "🌶️", color: "bg-red-500" },
  MINT: { name: "mint", hebrew: "נענע", hebrewNikud: "נַעֲנַע", english: "Mint", emoji: "🌿", color: "bg-green-400" },
};

export const ALL_SMELLS_TASTES = createItemsList(SMELL_TASTE_CONSTANTS);
