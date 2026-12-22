import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const SUPERHEROES_CONSTANTS: Record<string, BaseGameItem> = {
  FLYING: { name: "flying", hebrew: "טיסה", hebrewNikud: "טִיסָה", english: "Flying", emoji: "🦸", color: "bg-blue-600" },
  STRENGTH: { name: "strength", hebrew: "כוח", hebrewNikud: "כֹּחַ", english: "Strength", emoji: "💪", color: "bg-red-600" },
  SPEED: { name: "speed", hebrew: "מהירות", hebrewNikud: "מְהִירוּת", english: "Speed", emoji: "⚡", color: "bg-yellow-400" },
  INVISIBILITY: { name: "invisibility", hebrew: "היעלמות", hebrewNikud: "הֵיעָלְמוּת", english: "Invisibility", emoji: "👻", color: "bg-gray-300" },
  LASER_EYES: { name: "laser-eyes", hebrew: "עיני לייזר", hebrewNikud: "עֵינֵי לֵייזֶר", english: "Laser Eyes", emoji: "👁️", color: "bg-red-500" },
  SHIELD: { name: "shield", hebrew: "מגן", hebrewNikud: "מָגֵן", english: "Shield", emoji: "🛡️", color: "bg-indigo-600" },
  WEB: { name: "web", hebrew: "רשת עכביש", hebrewNikud: "רֶשֶׁת עַכָּבִישׁ", english: "Spider Web", emoji: "🕸️", color: "bg-slate-600" },
  MAGNET: { name: "magnet", hebrew: "מגנט", hebrewNikud: "מַגְנֵט", english: "Magnet", emoji: "🧲", color: "bg-purple-700" },
  ICE: { name: "ice", hebrew: "קרח", hebrewNikud: "קֶרַח", english: "Ice Powers", emoji: "🧊", color: "bg-cyan-500" },
  FIRE: { name: "fire", hebrew: "אש", hebrewNikud: "אֵשׁ", english: "Fire Powers", emoji: "🔥", color: "bg-orange-500" },
  HEALING: { name: "healing", hebrew: "ריפוי", hebrewNikud: "רִיפּוּי", english: "Healing", emoji: "💚", color: "bg-green-500" },
  TELEPATHY: { name: "telepathy", hebrew: "טלפתיה", hebrewNikud: "טֶלֶפַּתְיָה", english: "Telepathy", emoji: "🧠", color: "bg-violet-600" },
};

export const SUPERHEROES_ITEMS = createItemsList(SUPERHEROES_CONSTANTS);
