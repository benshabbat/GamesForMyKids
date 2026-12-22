import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const GARDEN_PLANTS_CONSTANTS: Record<string, BaseGameItem> = {
  ROSE: { name: "rose", hebrew: "ורד", hebrewNikud: "וֶרֶד", english: "Rose", emoji: "🌹", color: "bg-red-500" },
  SUNFLOWER: { name: "sunflower", hebrew: "חמנייה", hebrewNikud: "חַמָּנִיָּה", english: "Sunflower", emoji: "🌻", color: "bg-yellow-500" },
  TULIP: { name: "tulip", hebrew: "צבעוני", hebrewNikud: "צִבְעוֹנִי", english: "Tulip", emoji: "🌷", color: "bg-pink-500" },
  DAISY: { name: "daisy", hebrew: "חרצית", hebrewNikud: "חַרְצִית", english: "Daisy", emoji: "🌼", color: "bg-yellow-400" },
  TREE: { name: "tree", hebrew: "עץ", hebrewNikud: "עֵץ", english: "Tree", emoji: "🌳", color: "bg-green-600" },
  SPROUT: { name: "sprout", hebrew: "נבט", hebrewNikud: "נֶבֶט", english: "Sprout", emoji: "🌱", color: "bg-green-400" },
  LEAF: { name: "leaf", hebrew: "עלה", hebrewNikud: "עָלֶה", english: "Leaf", emoji: "🍃", color: "bg-green-500" },
  BOUQUET: { name: "bouquet", hebrew: "זר פרחים", hebrewNikud: "זֵר פְּרָחִים", english: "Bouquet", emoji: "💐", color: "bg-pink-400" },
  CACTUS: { name: "cactus", hebrew: "קקטוס", hebrewNikud: "קַקְטוּס", english: "Cactus", emoji: "🌵", color: "bg-green-700" },
};

export const GARDEN_PLANTS_ITEMS = createItemsList(GARDEN_PLANTS_CONSTANTS);
