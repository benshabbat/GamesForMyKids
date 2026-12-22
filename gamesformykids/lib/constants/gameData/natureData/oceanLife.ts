import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const OCEAN_LIFE_CONSTANTS: Record<string, BaseGameItem> = {
  FISH: { name: "fish", hebrew: "דג", hebrewNikud: "דָּג", english: "Fish", emoji: "🐟", color: "bg-blue-400" },
  DOLPHIN: { name: "dolphin", hebrew: "דולפין", hebrewNikud: "דּוֹלְפִין", english: "Dolphin", emoji: "🐬", color: "bg-blue-500" },
  WHALE: { name: "whale", hebrew: "לוויתן", hebrewNikud: "לִוְיָתָן", english: "Whale", emoji: "🐋", color: "bg-blue-600" },
  SHARK: { name: "shark", hebrew: "כריש", hebrewNikud: "כָּרִישׁ", english: "Shark", emoji: "🦈", color: "bg-gray-600" },
  OCTOPUS: { name: "octopus", hebrew: "תמנון", hebrewNikud: "תַּמְנוּן", english: "Octopus", emoji: "🐙", color: "bg-purple-500" },
  SHELL: { name: "shell", hebrew: "צדף", hebrewNikud: "צֶדֶף", english: "Seashell", emoji: "🐚", color: "bg-pink-400" },
  LOBSTER: { name: "lobster", hebrew: "לובסטר", hebrewNikud: "לוֹבְּסְטֶר", english: "Lobster", emoji: "🦞", color: "bg-yellow-500" },
  SEAL: { name: "seal", hebrew: "כלב ים", hebrewNikud: "כֶּלֶב יָם", english: "Seal", emoji: "🦭", color: "bg-orange-400" },
  CRAB: { name: "crab", hebrew: "סרטן", hebrewNikud: "סַרְטָן", english: "Crab", emoji: "🦀", color: "bg-red-500" },
  TURTLE: { name: "turtle", hebrew: "צב", hebrewNikud: "צָב", english: "Turtle", emoji: "🐢", color: "bg-green-600" },
};

export const OCEAN_LIFE_ITEMS = createItemsList(OCEAN_LIFE_CONSTANTS);
