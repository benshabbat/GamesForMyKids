/**
 * נתוני המשחקים - ספורט ופעילות גופנית
 */

import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

/**
 * ===============================================
 * נתוני ספורט
 * ===============================================
 */
const SPORTS_CONSTANTS: Record<string, BaseGameItem> = {
  SOCCER: { name: "soccer", hebrew: "כדורגל", hebrewNikud: "כַּדּוּרֶגֶל", english: "Soccer", emoji: "⚽", color: "bg-green-500" },
  BASKETBALL: { name: "basketball", hebrew: "כדורסל", hebrewNikud: "כַּדּוּרְסַל", english: "Basketball", emoji: "🏀", color: "bg-orange-500" },
  TENNIS: { name: "tennis", hebrew: "טניס", hebrewNikud: "טֶנִיס", english: "Tennis", emoji: "🎾", color: "bg-yellow-500" },
  SWIMMING: { name: "swimming", hebrew: "שחייה", hebrewNikud: "שְׂחִיָּה", english: "Swimming", emoji: "🏊", color: "bg-blue-500" },
  RUNNING: { name: "running", hebrew: "ריצה", hebrewNikud: "רִיצָה", english: "Running", emoji: "🏃", color: "bg-red-500" },
  CYCLING: { name: "cycling", hebrew: "רכיבה על אופניים", hebrewNikud: "רְכִיבָה עַל אוֹפַנַּיִים", english: "Cycling", emoji: "🚴", color: "bg-green-400" },
  VOLLEYBALL: { name: "volleyball", hebrew: "כדורעף", hebrewNikud: "כַּדּוּרְעָף", english: "Volleyball", emoji: "🏐", color: "bg-purple-500" },
  BADMINTON: { name: "badminton", hebrew: "בדמינטון", hebrewNikud: "בֶּדְמִינְטוֹן", english: "Badminton", emoji: "🏸", color: "bg-pink-500" },
  BOXING: { name: "boxing", hebrew: "אגרוף", hebrewNikud: "אִגְרוּף", english: "Boxing", emoji: "🥊", color: "bg-gray-700" },
  WRESTLING: { name: "wrestling", hebrew: "היאבקות", hebrewNikud: "הֵאָבְקוּת", english: "Wrestling", emoji: "🤼", color: "bg-indigo-500" },
  GYMNASTICS: { name: "gymnastics", hebrew: "התעמלות", hebrewNikud: "הִתְעַמְּלוּת", english: "Gymnastics", emoji: "🤸", color: "bg-pink-400" },
  WEIGHTLIFTING: { name: "weightlifting", hebrew: "הרמת משקולות", hebrewNikud: "הֲרָמַת מִשְׁקוֹלוֹת", english: "Weightlifting", emoji: "🏋️", color: "bg-gray-600" },
};

// ייצוא רשימות והגדרות
export const SPORTS_ITEMS = createItemsList(SPORTS_CONSTANTS);

