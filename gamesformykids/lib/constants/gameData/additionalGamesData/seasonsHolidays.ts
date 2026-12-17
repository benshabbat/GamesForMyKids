import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList, createPronunciationDictionary, DEFAULT_GAME_CONFIG, itemByName } from "@/lib/constants/core";
import { JEWISH_HOLIDAYS_CONSTANTS } from "@/lib/constants/gameData/technology";

// Seasons-holidays (retired: its holidays are all in jewish-holidays) reuses those holiday cards,
// each with its own tone and, for some, its own key, English label or colour.
const jewishHoliday = (name: string) => itemByName(JEWISH_HOLIDAYS_CONSTANTS, name);

export const SEASONS_HOLIDAYS_CONSTANTS: Record<string, BaseGameItem> = {
  SPRING: { name: "spring", hebrew: "אביב", hebrewNikud: "אָבִיב", english: "Spring", emoji: "🌸", color: "bg-pink-400", sound: [440, 550, 660] },
  SUMMER: { name: "summer", hebrew: "קיץ", hebrewNikud: "קַיִץ", english: "Summer", emoji: "☀️", color: "bg-yellow-500", sound: [523, 659, 784] },
  AUTUMN: { name: "autumn", hebrew: "סתיו", hebrewNikud: "סְתָיו", english: "Autumn", emoji: "🍂", color: "bg-orange-500", sound: [392, 494, 587] },
  WINTER: { name: "winter", hebrew: "חורף", hebrewNikud: "חֹרֶף", english: "Winter", emoji: "❄️", color: "bg-blue-300", sound: [294, 370, 440] },
  PASSOVER: { ...jewishHoliday("passover"), color: "bg-red-500", sound: [349, 440, 523] },
  ROSH_HASHANA: { ...jewishHoliday("rosh_hashana"), name: "rosh-hashana", english: "Rosh Hashana", color: "bg-red-400", sound: [330, 415, 494] },
  YOM_KIPPUR: { ...jewishHoliday("yom_kippur"), name: "yom-kippur", sound: [262, 330, 392] },
  SUKKOT: { ...jewishHoliday("sukkot"), sound: [587, 698, 831] },
  HANUKKAH: { ...jewishHoliday("hanukkah"), color: "bg-blue-600", sound: [196, 247, 294] },
  PURIM: { ...jewishHoliday("purim"), sound: [277, 349, 415] },
};

export const SEASONS_HOLIDAYS_ITEMS = createItemsList(SEASONS_HOLIDAYS_CONSTANTS);
export const SEASONS_HOLIDAYS_PRONUNCIATIONS = createPronunciationDictionary(SEASONS_HOLIDAYS_CONSTANTS);
export const SEASONS_HOLIDAYS_CONFIG = {
  ...DEFAULT_GAME_CONFIG,
  title: "משחק עונות השנה ומועדים",
  subTitle: "למד על עונות השנה והחגים היהודיים!",
  description: "גלה את עונות השנה והחגים המיוחדים!",
  instructions: "לחץ על העונה או החג הנכון",
};
