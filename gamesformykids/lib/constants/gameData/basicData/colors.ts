import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const COLOR_CONSTANTS: Record<string, BaseGameItem> = {
  RED: { name: "red", hebrew: "אדום", hebrewNikud: "אָדֹם", english: "Red", emoji: "🔴", color: "bg-gradient-to-br from-red-400 to-red-600" },
  BLUE: { name: "blue", hebrew: "כחול", hebrewNikud: "כָּחֹל", english: "Blue", emoji: "🔵", color: "bg-gradient-to-br from-blue-400 to-blue-600" },
  GREEN: { name: "green", hebrew: "ירוק", hebrewNikud: "יָרֹק", english: "Green", emoji: "🟢", color: "bg-gradient-to-br from-green-400 to-green-600" },
  YELLOW: { name: "yellow", hebrew: "צהוב", hebrewNikud: "צָהֹב", english: "Yellow", emoji: "🟡", color: "bg-gradient-to-br from-yellow-400 to-yellow-600" },
  PURPLE: { name: "purple", hebrew: "סגול", hebrewNikud: "סָגֹל", english: "Purple", emoji: "🟣", color: "bg-gradient-to-br from-purple-400 to-purple-600" },
  ORANGE: { name: "orange", hebrew: "כתום", hebrewNikud: "כָּתֹם", english: "Orange", emoji: "🟠", color: "bg-gradient-to-br from-orange-400 to-orange-600" },
  PINK: { name: "pink", hebrew: "ורוד", hebrewNikud: "וָרֹד", english: "Pink", emoji: "💗", color: "bg-gradient-to-br from-pink-400 to-pink-600" },
  BROWN: { name: "brown", hebrew: "חום", hebrewNikud: "חוּם", english: "Brown", emoji: "🤎", color: "bg-gradient-to-br from-amber-500 to-amber-700" },
  BLACK: { name: "black", hebrew: "שחור", hebrewNikud: "שָׁחֹר", english: "Black", emoji: "⚫", color: "bg-gradient-to-br from-gray-800 to-gray-950" },
  WHITE: { name: "white", hebrew: "לבן", hebrewNikud: "לָבָן", english: "White", emoji: "⚪", color: "bg-gradient-to-br from-gray-50 to-gray-200 border-2 border-gray-300" },
};

export const ALL_COLORS = createItemsList(COLOR_CONSTANTS);

// Advanced colors — gוunים and special colors

export const ADVANCED_COLORS_CONSTANTS: Record<string, BaseGameItem> = {
  TURQUOISE: { name: "turquoise", hebrew: "טורקיז", hebrewNikud: "טוּרקִיז", english: "Turquoise", emoji: "💠", color: "bg-cyan-400" },
  MAGENTA: { name: "magenta", hebrew: "מגנטה", hebrewNikud: "מַגֶנְטָה", english: "Magenta", emoji: "🟣", color: "bg-fuchsia-500" },
  CORAL: { name: "coral", hebrew: "אלמוג", hebrewNikud: "אַלמוֹג", english: "Coral", emoji: "🧡", color: "bg-orange-300" },
  AMBER: { name: "amber", hebrew: "ענבר", hebrewNikud: "עַנְבָר", english: "Amber", emoji: "🟨", color: "bg-yellow-600" },
  EMERALD: { name: "emerald", hebrew: "אמרלד", hebrewNikud: "אַמְרַלד", english: "Emerald", emoji: "🟢", color: "bg-emerald-500" },
  RUBY: { name: "ruby", hebrew: "רובי", hebrewNikud: "רוּבִי", english: "Ruby", emoji: "🔴", color: "bg-red-600" },
  SAPPHIRE: { name: "sapphire", hebrew: "ספיר", hebrewNikud: "סַפִּיר", english: "Sapphire", emoji: "🔵", color: "bg-blue-600" },
  LAVENDER: { name: "lavender", hebrew: "לבנדר", hebrewNikud: "לַבֶנְדֶר", english: "Lavender", emoji: "💜", color: "bg-purple-300" },
  BURGUNDY: { name: "burgundy", hebrew: "בורגונדי", hebrewNikud: "בּוּרְגוּנְדִּי", english: "Burgundy", emoji: "🍷", color: "bg-red-800" },
  OLIVE: { name: "olive", hebrew: "זית", hebrewNikud: "זַיִת", english: "Olive", emoji: "🫒", color: "bg-green-600" },
  IVORY: { name: "ivory", hebrew: "שנהב", hebrewNikud: "שֶׁנְהָב", english: "Ivory", emoji: "🤍", color: "bg-yellow-50" },
  PLATINUM: { name: "platinum", hebrew: "פלטינום", hebrewNikud: "פְּלַטִינוּם", english: "Platinum", emoji: "⚪", color: "bg-gray-300" }
};

export const ADVANCED_COLORS_ITEMS = createItemsList(ADVANCED_COLORS_CONSTANTS);
