import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList, itemByName } from "@/lib/constants/core";
import { JEWISH_HOLIDAYS_CONSTANTS } from "@/lib/constants/gameData/technology";

// Seasons-holidays (retired: its holidays are all in jewish-holidays) reuses those holiday cards,
// each with its own tone and, for some, its own key, English label or colour.
const jewishHoliday = (name: string) => itemByName(JEWISH_HOLIDAYS_CONSTANTS, name);

export const SEASONS_HOLIDAYS_CONSTANTS: Record<string, BaseGameItem> = {
  SPRING: { name: "spring", hebrew: "אביב", hebrewNikud: "אָבִיב", english: "Spring", emoji: "🌸", color: "bg-pink-400" },
  SUMMER: { name: "summer", hebrew: "קיץ", hebrewNikud: "קַיִץ", english: "Summer", emoji: "☀️", color: "bg-yellow-500" },
  AUTUMN: { name: "autumn", hebrew: "סתיו", hebrewNikud: "סְתָיו", english: "Autumn", emoji: "🍂", color: "bg-orange-500" },
  WINTER: { name: "winter", hebrew: "חורף", hebrewNikud: "חֹרֶף", english: "Winter", emoji: "❄️", color: "bg-blue-300" },
  PASSOVER: { ...jewishHoliday("passover"), color: "bg-red-500" },
  ROSH_HASHANA: { ...jewishHoliday("rosh_hashana"), name: "rosh-hashana", english: "Rosh Hashana", color: "bg-red-400" },
  YOM_KIPPUR: { ...jewishHoliday("yom_kippur"), name: "yom-kippur" },
  SUKKOT: { ...jewishHoliday("sukkot") },
  HANUKKAH: { ...jewishHoliday("hanukkah"), color: "bg-blue-600" },
  PURIM: { ...jewishHoliday("purim") },
};

export const SEASONS_HOLIDAYS_ITEMS = createItemsList(SEASONS_HOLIDAYS_CONSTANTS);
