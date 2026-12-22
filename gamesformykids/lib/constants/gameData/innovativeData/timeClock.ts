import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList, itemByName } from "@/lib/constants/core";
import { DAYS_OF_WEEK } from "@/lib/constants/gameData/daysMonths";

const weekday = (name: string) => itemByName(DAYS_OF_WEEK, name);

export const TIME_CLOCK_CONSTANTS: Record<string, BaseGameItem> = {
  // שעות היום
  MORNING_SUNRISE: { name: "morning_sunrise", hebrew: "בוקר - זריחה", hebrewNikud: "בֹּקֶר - זְרִיחָה", english: "Morning Sunrise", emoji: "🌅", color: "bg-orange-300" },
  NOON_MIDDAY: { name: "noon_midday", hebrew: "צהריים - שיא היום", hebrewNikud: "צָהֳרַיִם - שִׁיא הַיּוֹם", english: "Noon Midday", emoji: "☀️", color: "bg-yellow-400" },
  EVENING_SUNSET: { name: "evening_sunset", hebrew: "ערב - שקיעה", hebrewNikud: "עֶרֶב - שְׁקִיעָה", english: "Evening Sunset", emoji: "🌇", color: "bg-orange-500" },
  NIGHT_STARS: { name: "night_stars", hebrew: "לילה - כוכבים", hebrewNikud: "לַיְלָה - כּוֹכָבִים", english: "Night Stars", emoji: "🌙", color: "bg-purple-800" },

  // ימי השבוע — Sunday–Thursday are the days-of-week cards with this game's own colour and tone
  SUNDAY_REST: { ...weekday("sunday"), name: "sunday_rest", color: "bg-red-400" },
  MONDAY_START: { ...weekday("monday"), name: "monday_start", color: "bg-blue-400" },
  TUESDAY: { ...weekday("tuesday"), color: "bg-green-400" },
  WEDNESDAY: { ...weekday("wednesday"), color: "bg-purple-400" },
  THURSDAY: { ...weekday("thursday"), color: "bg-orange-400" },
  FRIDAY_SHABBAT: { name: "friday_shabbat", hebrew: "יום שישי - ערב שבת", hebrewNikud: "יוֹם שִׁישִׁי - עֶרֶב שַׁבָּת", english: "Friday - Shabbat Eve", emoji: "🕯️", color: "bg-yellow-600" },
  SATURDAY_FAMILY: { name: "saturday_family", hebrew: "יום שבת - משפחה", hebrewNikud: "יוֹם שַׁבָּת - מִשְׁפָּחָה", english: "Saturday Family", emoji: "👨‍👩‍👧‍👦", color: "bg-green-400" },

  // חודשים ועונות
  SPRING_FLOWERS: { name: "spring_flowers", hebrew: "אביב - פרחים", hebrewNikud: "אָבִיב - פְּרָחִים", english: "Spring Flowers", emoji: "🌸", color: "bg-pink-300" },
  SUMMER_BEACH: { name: "summer_beach", hebrew: "קיץ - חוף", hebrewNikud: "קַיִץ - חוֹף", english: "Summer Beach", emoji: "🏖️", color: "bg-blue-300" },
  AUTUMN_LEAVES: { name: "autumn_leaves", hebrew: "סתיו - עלים", hebrewNikud: "סְתָיו - עָלִים", english: "Autumn Leaves", emoji: "🍂", color: "bg-orange-400" },
  WINTER_SNOW: { name: "winter_snow", hebrew: "חורף - שלג", hebrewNikud: "חֹרֶף - שֶׁלֶג", english: "Winter Snow", emoji: "❄️", color: "bg-blue-200" },
};

export const TIME_CLOCK_ITEMS = createItemsList(TIME_CLOCK_CONSTANTS);
