import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const TOOL_CONSTANTS: Record<string, BaseGameItem> = {
  HAMMER: { name: "hammer", hebrew: "פטיש", hebrewNikud: "פַּטִּישׁ", english: "Hammer", emoji: "🔨", color: "bg-gray-600" },
  SCREWDRIVER: { name: "screwdriver", hebrew: "מברג", hebrewNikud: "מַבְרֵג", english: "Screwdriver", emoji: "🪛", color: "bg-blue-500" },
  SAW: { name: "saw", hebrew: "מסור", hebrewNikud: "מַסּוֹר", english: "Saw", emoji: "🪚", color: "bg-yellow-600" },
  SCISSORS: { name: "scissors", hebrew: "מספריים", hebrewNikud: "מִסְפָּרַיִם", english: "Scissors", emoji: "✂️", color: "bg-purple-500" },
};

export const ALL_TOOLS = createItemsList(TOOL_CONSTANTS);
