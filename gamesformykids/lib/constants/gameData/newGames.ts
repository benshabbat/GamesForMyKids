/**
 * נתוני המשחקים החדשים - מזון מסביב לעולם ומחזור
 */

import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

/**
 * ===============================================
 * נתוני מזון מסביב לעולם
 * ===============================================
 */
export const WORLD_FOOD_CONSTANTS: Record<string, BaseGameItem> = {
  PIZZA: { name: "pizza", hebrew: "פיצה", hebrewNikud: "פִּיצָה", english: "Pizza", emoji: "🍕", color: "bg-red-500" },
  FALAFEL: { name: "falafel", hebrew: "פלאפל", hebrewNikud: "פָלָאפֶל", english: "Falafel", emoji: "🧆", color: "bg-green-500" },
  SUSHI: { name: "sushi", hebrew: "סושי", hebrewNikud: "סוּשִׁי", english: "Sushi", emoji: "🍣", color: "bg-blue-500" },
  TACO: { name: "taco", hebrew: "טאקו", hebrewNikud: "טָאקוֹ", english: "Taco", emoji: "🌮", color: "bg-yellow-500" },
  PASTA: { name: "pasta", hebrew: "פסטה", hebrewNikud: "פַּסְטָה", english: "Pasta", emoji: "🍝", color: "bg-orange-500" },
  BURGER: { name: "burger", hebrew: "המבורגר", hebrewNikud: "הַמְבּוּרְגֶּר", english: "Burger", emoji: "🍔", color: "bg-amber-700" },
  RAMEN: { name: "ramen", hebrew: "ראמן", hebrewNikud: "רָאמֶן", english: "Ramen", emoji: "🍜", color: "bg-amber-500" },
  CROISSANT: { name: "croissant", hebrew: "קרואסון", hebrewNikud: "קרוּאסוֹן", english: "Croissant", emoji: "🥐", color: "bg-yellow-600" },
  PAELLA: { name: "paella", hebrew: "פאייה", hebrewNikud: "פָּאיָּה", english: "Paella", emoji: "🥘", color: "bg-red-600" },
  DUMPLING: { name: "dumpling", hebrew: "כיסונין", hebrewNikud: "כִּיסוּנִין", english: "Dumpling", emoji: "🥟", color: "bg-pink-500" },
};

/**
 * ===============================================
 * נתוני מחזור וקיימות
 * ===============================================
 */
export const RECYCLING_CONSTANTS: Record<string, BaseGameItem> = {
  PLASTIC_BOTTLE: { name: "plastic-bottle", hebrew: "בקבוק פלסטיק", hebrewNikud: "בַּקְבּוּק פְּלַסְטִיק", english: "Plastic Bottle", emoji: "🧴", color: "bg-blue-400" },
  PAPER: { name: "paper", hebrew: "נייר", hebrewNikud: "נְיָר", english: "Paper", emoji: "📄", color: "bg-white" },
  GLASS: { name: "glass", hebrew: "זכוכית", hebrewNikud: "זְכוּכִית", english: "Glass", emoji: "🍾", color: "bg-cyan-300" },
  ALUMINUM_CAN: { name: "aluminum-can", hebrew: "פחית אלומיניום", hebrewNikud: "פַּחִית אֲלוּמִינְיוּם", english: "Aluminum Can", emoji: "🥫", color: "bg-gray-400" },
  CARDBOARD: { name: "cardboard", hebrew: "קרטון", hebrewNikud: "קַרְטוֹן", english: "Cardboard", emoji: "📦", color: "bg-amber-600" },
  BATTERY: { name: "battery", hebrew: "סוללה", hebrewNikud: "סוֹלְלָה", english: "Battery", emoji: "🔋", color: "bg-green-600" },
  ELECTRONICS: { name: "electronics", hebrew: "אלקטרוניקה", hebrewNikud: "אֶלֶקְטרוֹנִיקָה", english: "Electronics", emoji: "📱", color: "bg-black" },
  ORGANIC_WASTE: { name: "organic-waste", hebrew: "פסולת אורגנית", hebrewNikud: "פְּסֹלֶת אוֹרְגָּנִית", english: "Organic Waste", emoji: "🍌", color: "bg-amber-600" },
  RECYCLING_BIN: { name: "recycling-bin", hebrew: "פח מחזור", hebrewNikud: "פַּח מִחְזוּר", english: "Recycling Bin", emoji: "♻️", color: "bg-green-500" },
  COMPOST: { name: "compost", hebrew: "קומפוסט", hebrewNikud: "קוֹמְפּוֹסְט", english: "Compost", emoji: "🌱", color: "bg-green-700" },
};

// רשימות מוכנות לשימוש
export const WORLD_FOOD_ITEMS = createItemsList(WORLD_FOOD_CONSTANTS);
export const RECYCLING_ITEMS = createItemsList(RECYCLING_CONSTANTS);
