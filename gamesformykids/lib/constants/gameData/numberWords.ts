import type { BaseGameItem } from "@/lib/types/core/base";
import { ALL_NUMBERS } from "@/lib/constants/gameData/basicData/numbers";

/** 0–10 are the numbers deck's cards (without their tone); 11–20 exist only here. */
export const NUMBER_WORDS: BaseGameItem[] = [
  ...ALL_NUMBERS.map(({ sound: _tone, ...word }) => word),
  { name: "eleven",    hebrew: "אחת עשרה",    hebrewNikud: "אַחַת עֶשְׂרֵה",       english: "Eleven",    emoji: "1️⃣1️⃣", digit: "11", color: "bg-gradient-to-br from-violet-400 to-violet-600" },
  { name: "twelve",    hebrew: "שתים עשרה",   hebrewNikud: "שְׁתֵּים עֶשְׂרֵה",     english: "Twelve",    emoji: "1️⃣2️⃣", digit: "12", color: "bg-gradient-to-br from-fuchsia-400 to-fuchsia-600" },
  { name: "thirteen",  hebrew: "שלוש עשרה",  hebrewNikud: "שְׁלוֹשׁ עֶשְׂרֵה",  english: "Thirteen",  emoji: "1️⃣3️⃣", digit: "13", color: "bg-gradient-to-br from-rose-400 to-rose-600" },
  { name: "fourteen",  hebrew: "ארבע עשרה",  hebrewNikud: "אַרְבַּע עֶשְׂרֵה",  english: "Fourteen",  emoji: "1️⃣4️⃣", digit: "14", color: "bg-gradient-to-br from-amber-400 to-amber-600" },
  { name: "fifteen",   hebrew: "חמש עשרה",  hebrewNikud: "חֲמֵשׁ עֶשְׂרֵה",   english: "Fifteen",   emoji: "1️⃣5️⃣", digit: "15", color: "bg-gradient-to-br from-lime-400 to-lime-600" },
  { name: "sixteen",   hebrew: "שש עשרה",   hebrewNikud: "שֵׁשׁ עֶשְׂרֵה",    english: "Sixteen",   emoji: "1️⃣6️⃣", digit: "16", color: "bg-gradient-to-br from-emerald-400 to-emerald-600" },
  { name: "seventeen", hebrew: "שבע עשרה",   hebrewNikud: "שְׁבַע עֶשְׂרֵה",    english: "Seventeen", emoji: "1️⃣7️⃣", digit: "17", color: "bg-gradient-to-br from-sky-400 to-sky-600" },
  { name: "eighteen",  hebrew: "שמונה עשרה",  hebrewNikud: "שְׁמוֹנֶה עֶשְׂרֵה",   english: "Eighteen",  emoji: "1️⃣8️⃣", digit: "18", color: "bg-gradient-to-br from-blue-500 to-blue-700" },
  { name: "nineteen",  hebrew: "תשע עשרה",   hebrewNikud: "תְּשַׁע עֶשְׂרֵה",   english: "Nineteen",  emoji: "1️⃣9️⃣", digit: "19", color: "bg-gradient-to-br from-green-500 to-green-700" },
  { name: "twenty",    hebrew: "עשרים",      hebrewNikud: "עֶשְׂרִים",          english: "Twenty",    emoji: "2️⃣0️⃣", digit: "20", color: "bg-gradient-to-br from-purple-500 to-purple-700" },
];
