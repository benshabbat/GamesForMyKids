import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const NATURE_SOUNDS_CONSTANTS: Record<string, BaseGameItem> = {
  BIRD_SONG: { name: "bird-song", hebrew: "ציוץ ציפור", hebrewNikud: "צִיּוּץ צִפּוֹר", english: "Bird Song", emoji: "🐦", color: "bg-yellow-400" },
  RAIN: { name: "rain", hebrew: "גשם", hebrewNikud: "גֶּשֶׁם", english: "Rain", emoji: "🌧️", color: "bg-blue-400" },
  WIND: { name: "wind", hebrew: "רוח", hebrewNikud: "רוּחַ", english: "Wind", emoji: "💨", color: "bg-gray-300" },
  OCEAN_WAVES: { name: "ocean-waves", hebrew: "גלי ים", hebrewNikud: "גַּלֵּי יָם", english: "Ocean Waves", emoji: "🌊", color: "bg-blue-500" },
  THUNDER: { name: "thunder", hebrew: "רעם", hebrewNikud: "רַעַם", english: "Thunder", emoji: "🌩️", color: "bg-gray-700" },
  CRICKET: { name: "cricket", hebrew: "צרצר", hebrewNikud: "צְרָצַר", english: "Cricket", emoji: "🦗", color: "bg-green-400" },
  FROG: { name: "frog", hebrew: "צפרדע", hebrewNikud: "צְפַרְדֵּעַ", english: "Frog", emoji: "🐸", color: "bg-green-500" },
  OWL: { name: "owl", hebrew: "ינשוף", hebrewNikud: "יַנְשׁוּף", english: "Owl", emoji: "🦉", color: "bg-amber-700" },
  BEE: { name: "bee", hebrew: "דבורה", hebrewNikud: "דְּבוֹרָה", english: "Bee", emoji: "🐝", color: "bg-yellow-500" },
};

export const NATURE_SOUNDS_ITEMS = createItemsList(NATURE_SOUNDS_CONSTANTS);
