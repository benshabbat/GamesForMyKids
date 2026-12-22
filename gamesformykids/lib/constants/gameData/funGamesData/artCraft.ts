import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const ART_CRAFT_CONSTANTS: Record<string, BaseGameItem> = {
  PAINTBRUSH: { name: "paintbrush", hebrew: "מכחול", hebrewNikud: "מִכְחוֹל", english: "Paintbrush", emoji: "🖌️", color: "bg-red-400" },
  PENCIL: { name: "pencil", hebrew: "עיפרון", hebrewNikud: "עִפָּרוֹן", english: "Pencil", emoji: "✏️", color: "bg-yellow-400" },
  SCISSORS: { name: "scissors", hebrew: "מספריים", hebrewNikud: "מִסְפָּרַיִם", english: "Scissors", emoji: "✂️", color: "bg-gray-500" },
  YARN: { name: "yarn", hebrew: "צמר", hebrewNikud: "צֶמֶר", english: "Yarn", emoji: "🧶", color: "bg-amber-300" },
  CLAY: { name: "clay", hebrew: "חימר", hebrewNikud: "חֵימָר", english: "Clay", emoji: "🏺", color: "bg-orange-600" },
  PAPER: { name: "paper", hebrew: "נייר", hebrewNikud: "נְיָר", english: "Paper", emoji: "📄", color: "bg-pink-400" },
  PALETTE: { name: "palette", hebrew: "לוח צבעים", hebrewNikud: "לוּחַ צְבָעִים", english: "Palette", emoji: "🎨", color: "bg-gradient-to-br from-red-400 to-blue-400" },
  CRAYON: { name: "crayon", hebrew: "צבע שעווה", hebrewNikud: "צֶבַע שַׁעֲוָה", english: "Crayon", emoji: "🖍️", color: "bg-orange-400" },
  PICTURE: { name: "picture", hebrew: "תמונה", hebrewNikud: "תְּמוּנָה", english: "Picture", emoji: "🖼️", color: "bg-amber-100" },
  PEN: { name: "pen", hebrew: "עט", hebrewNikud: "עֵט", english: "Pen", emoji: "🖊️", color: "bg-blue-500" },
  RULER: { name: "ruler", hebrew: "סרגל", hebrewNikud: "סַרְגֵּל", english: "Ruler", emoji: "📏", color: "bg-yellow-600" },
};

export const ART_CRAFT_ITEMS = createItemsList(ART_CRAFT_CONSTANTS);
