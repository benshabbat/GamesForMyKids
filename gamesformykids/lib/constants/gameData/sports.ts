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
  SOCCER: { name: "soccer", hebrew: "כדורגל", hebrewNikud: "כַּדּוּרֶגֶל", english: "Soccer", emoji: "⚽", color: "bg-green-500", sound: [440, 550, 660] },
  BASKETBALL: { name: "basketball", hebrew: "כדורסל", hebrewNikud: "כַּדּוּרְסַל", english: "Basketball", emoji: "🏀", color: "bg-orange-500", sound: [392, 494, 587] },
  TENNIS: { name: "tennis", hebrew: "טניס", hebrewNikud: "טֶנִיס", english: "Tennis", emoji: "🎾", color: "bg-yellow-500", sound: [349, 440, 523] },
  SWIMMING: { name: "swimming", hebrew: "שחייה", hebrewNikud: "שְׂחִיָּה", english: "Swimming", emoji: "🏊", color: "bg-blue-500", sound: [523, 659, 784] },
  RUNNING: { name: "running", hebrew: "ריצה", hebrewNikud: "רִיצָה", english: "Running", emoji: "🏃", color: "bg-red-500", sound: [294, 370, 440] },
  CYCLING: { name: "cycling", hebrew: "רכיבה על אופניים", hebrewNikud: "רְכִיבָה עַל אוֹפַנַּיִים", english: "Cycling", emoji: "🚴", color: "bg-green-400", sound: [330, 415, 494] },
  VOLLEYBALL: { name: "volleyball", hebrew: "כדורעף", hebrewNikud: "כַּדּוּרְעָף", english: "Volleyball", emoji: "🏐", color: "bg-purple-500", sound: [587, 698, 784] },
  BADMINTON: { name: "badminton", hebrew: "בדמינטון", hebrewNikud: "בֶּדְמִינְטוֹן", english: "Badminton", emoji: "🏸", color: "bg-pink-500", sound: [196, 247, 294] },
  BOXING: { name: "boxing", hebrew: "אגרוף", hebrewNikud: "אִגְרוּף", english: "Boxing", emoji: "🥊", color: "bg-gray-700", sound: [659, 831, 988] },
  WRESTLING: { name: "wrestling", hebrew: "היאבקות", hebrewNikud: "הֵאָבְקוּת", english: "Wrestling", emoji: "🤼", color: "bg-indigo-500", sound: [277, 349, 415] },
  GYMNASTICS: { name: "gymnastics", hebrew: "התעמלות", hebrewNikud: "הִתְעַמְּלוּת", english: "Gymnastics", emoji: "🤸", color: "bg-pink-400", sound: [415, 523, 622] },
  WEIGHTLIFTING: { name: "weightlifting", hebrew: "הרמת משקולות", hebrewNikud: "הֲרָמַת מִשְׁקוֹלוֹת", english: "Weightlifting", emoji: "🏋️", color: "bg-gray-600", sound: [220, 277, 330] },
};

// ייצוא רשימות והגדרות
export const SPORTS_ITEMS = createItemsList(SPORTS_CONSTANTS);

