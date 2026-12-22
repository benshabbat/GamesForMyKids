import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const TOUCH_SENSES_CONSTANTS: Record<string, BaseGameItem> = {
  // מרקמים
  SOFT_COTTON: { name: "soft_cotton", hebrew: "כותנה רכה", hebrewNikud: "כֻּתְנָה רַכָּה", english: "Soft Cotton", emoji: "🤍", color: "bg-white" },
  ROUGH_SANDPAPER: { name: "rough_sandpaper", hebrew: "נייר זכוכית מחוספס", hebrewNikud: "נְיַר זְכוּכִית מְחֻסְפָּס", english: "Rough Sandpaper", emoji: "🟫", color: "bg-yellow-700" },
  SMOOTH_GLASS: { name: "smooth_glass", hebrew: "זכוכית חלקה", hebrewNikud: "זְכוּכִית חֲלַקָּה", english: "Smooth Glass", emoji: "✨", color: "bg-blue-100" },
  SPONGE: { name: "sponge", hebrew: "ספוג", hebrewNikud: "סְפוֹג", english: "Sponge", emoji: "🧽", color: "bg-cyan-300" },

  // טמפרטורות
  ICE_COLD: { name: "ice_cold", hebrew: "קרח קר", hebrewNikud: "קֶרַח קַר", english: "Ice Cold", emoji: "🧊", color: "bg-blue-200" },
  WARM_SUN: { name: "warm_sun", hebrew: "שמש חמה", hebrewNikud: "שֶׁמֶשׁ חַמָּה", english: "Warm Sun", emoji: "☀️", color: "bg-yellow-400" },
  COOL_BREEZE: { name: "cool_breeze", hebrew: "רוח קרירה", hebrewNikud: "רוּחַ קְרִירָה", english: "Cool Breeze", emoji: "🌬️", color: "bg-blue-300" },
  HOT_FIRE: { name: "hot_fire", hebrew: "אש לוהטת", hebrewNikud: "אֵשׁ לוֹהֶטֶת", english: "Hot Fire", emoji: "🔥", color: "bg-red-500" },

  // חושי גוף
  TICKLE_FEATHER: { name: "tickle_feather", hebrew: "נוצה מדגדגת", hebrewNikud: "נוֹצָה מְדַגְדֶּגֶת", english: "Tickle Feather", emoji: "🪶", color: "bg-pink-300" },
  HEAVY_WEIGHT: { name: "heavy_weight", hebrew: "משקל כבד", hebrewNikud: "מִשְׁקָל כָּבֵד", english: "Heavy Weight", emoji: "🏋️", color: "bg-gray-700" },
  LIGHT_BALLOON: { name: "light_balloon", hebrew: "בלון קל", hebrewNikud: "בַּלּוֹן קַל", english: "Light Balloon", emoji: "🎈", color: "bg-red-300" },
  VIBRATE_PHONE: { name: "vibrate_phone", hebrew: "רטט טלפון", hebrewNikud: "רֶטֶט טֶלֶפוֹן", english: "Vibrate Phone", emoji: "📳", color: "bg-purple-400" },
};

export const TOUCH_SENSES_ITEMS = createItemsList(TOUCH_SENSES_CONSTANTS);
