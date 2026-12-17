import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList, createPronunciationDictionary, DEFAULT_GAME_CONFIG, itemByName } from "@/lib/constants/core";
import { DAYS_OF_WEEK } from "@/lib/constants/gameData/daysMonths";

const weekday = (name: string) => itemByName(DAYS_OF_WEEK, name);

export const TIME_CLOCK_CONSTANTS: Record<string, BaseGameItem> = {
  // שעות היום
  MORNING_SUNRISE: { name: "morning_sunrise", hebrew: "בוקר - זריחה", hebrewNikud: "בֹּקֶר - זְרִיחָה", english: "Morning Sunrise", emoji: "🌅", color: "bg-orange-300", sound: [392, 440, 494] },
  NOON_MIDDAY: { name: "noon_midday", hebrew: "צהריים - שיא היום", hebrewNikud: "צָהֳרַיִם - שִׁיא הַיּוֹם", english: "Noon Midday", emoji: "☀️", color: "bg-yellow-400", sound: [523, 587, 659] },
  EVENING_SUNSET: { name: "evening_sunset", hebrew: "ערב - שקיעה", hebrewNikud: "עֶרֶב - שְׁקִיעָה", english: "Evening Sunset", emoji: "🌇", color: "bg-orange-500", sound: [349, 392, 440] },
  NIGHT_STARS: { name: "night_stars", hebrew: "לילה - כוכבים", hebrewNikud: "לַיְלָה - כּוֹכָבִים", english: "Night Stars", emoji: "🌙", color: "bg-purple-800", sound: [262, 311, 370] },

  // ימי השבוע — Sunday–Thursday are the days-of-week cards with this game's own colour and tone
  SUNDAY_REST: { ...weekday("sunday"), name: "sunday_rest", color: "bg-red-400", sound: [440, 440, 440] },
  MONDAY_START: { ...weekday("monday"), name: "monday_start", color: "bg-blue-400", sound: [494, 494, 494] },
  TUESDAY: { ...weekday("tuesday"), color: "bg-green-400", sound: [523, 523, 523] },
  WEDNESDAY: { ...weekday("wednesday"), color: "bg-purple-400", sound: [554, 554, 554] },
  THURSDAY: { ...weekday("thursday"), color: "bg-orange-400", sound: [587, 587, 587] },
  FRIDAY_SHABBAT: { name: "friday_shabbat", hebrew: "יום שישי - שבת", hebrewNikud: "יוֹם שִׁישִׁי - שַׁבָּת", english: "Friday Shabbat", emoji: "🕯️", color: "bg-yellow-600", sound: [587, 659, 698] },
  SATURDAY_FAMILY: { name: "saturday_family", hebrew: "יום שבת - משפחה", hebrewNikud: "יוֹם שַׁבָּת - מִשְׁפָּחָה", english: "Saturday Family", emoji: "👨‍👩‍👧‍👦", color: "bg-green-400", sound: [523, 587, 622] },

  // חודשים ועונות
  SPRING_FLOWERS: { name: "spring_flowers", hebrew: "אביב - פרחים", hebrewNikud: "אָבִיב - פְּרָחִים", english: "Spring Flowers", emoji: "🌸", color: "bg-pink-300", sound: [523, 622, 740] },
  SUMMER_BEACH: { name: "summer_beach", hebrew: "קיץ - חוף", hebrewNikud: "קַיִץ - חוֹף", english: "Summer Beach", emoji: "🏖️", color: "bg-blue-300", sound: [659, 784, 880] },
  AUTUMN_LEAVES: { name: "autumn_leaves", hebrew: "סתיו - עלים", hebrewNikud: "סְתָיו - עָלִים", english: "Autumn Leaves", emoji: "🍂", color: "bg-orange-400", sound: [415, 494, 587] },
  WINTER_SNOW: { name: "winter_snow", hebrew: "חורף - שלג", hebrewNikud: "חֹרֶף - שֶׁלֶג", english: "Winter Snow", emoji: "❄️", color: "bg-blue-200", sound: [349, 415, 494] },
};

export const TIME_CLOCK_ITEMS = createItemsList(TIME_CLOCK_CONSTANTS);

export const TIME_CLOCK_PRONUNCIATIONS = createPronunciationDictionary(TIME_CLOCK_CONSTANTS);

export const TIME_CLOCK_GAME_CONSTANTS = {
  gameConfig: {
    ...DEFAULT_GAME_CONFIG,
    rounds: 12,
    timePerRound: 8000,
    pointsPerCorrect: 15,
    hintsEnabled: true,
    pronunciationEnabled: true,
    maxHints: 2,
    specialMechanic: 'time-learning',
  },
  items: TIME_CLOCK_ITEMS,
  pronunciations: TIME_CLOCK_PRONUNCIATIONS,
} as const;
