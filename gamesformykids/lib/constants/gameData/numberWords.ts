import type { BaseGameItem } from "@/lib/types/core/base";
import { ALL_NUMBERS } from "@/lib/constants/gameData/basicData/numbers";

/** 0–10 are the numbers deck's cards (without their tone); 11–20 exist only here. */
export const NUMBER_WORDS: BaseGameItem[] = [
  ...ALL_NUMBERS.map(({ sound: _tone, ...word }) => word),
  { name: "eleven",    hebrew: "אחד עשר",    hebrewNikud: "אַחַד עָשָׂר",       english: "Eleven",    emoji: "1️⃣1️⃣", digit: "11", color: "bg-gradient-to-br from-violet-400 to-violet-600" },
  { name: "twelve",    hebrew: "שנים עשר",   hebrewNikud: "שְׁנֵים עָשָׂר",     english: "Twelve",    emoji: "1️⃣2️⃣", digit: "12", color: "bg-gradient-to-br from-fuchsia-400 to-fuchsia-600" },
  { name: "thirteen",  hebrew: "שלושה עשר",  hebrewNikud: "שְׁלוֹשָׁה עָשָׂר",  english: "Thirteen",  emoji: "1️⃣3️⃣", digit: "13", color: "bg-gradient-to-br from-rose-400 to-rose-600" },
  { name: "fourteen",  hebrew: "ארבעה עשר",  hebrewNikud: "אַרְבָּעָה עָשָׂר",  english: "Fourteen",  emoji: "1️⃣4️⃣", digit: "14", color: "bg-gradient-to-br from-amber-400 to-amber-600" },
  { name: "fifteen",   hebrew: "חמישה עשר",  hebrewNikud: "חֲמִשָּׁה עָשָׂר",   english: "Fifteen",   emoji: "1️⃣5️⃣", digit: "15", color: "bg-gradient-to-br from-lime-400 to-lime-600" },
  { name: "sixteen",   hebrew: "שישה עשר",   hebrewNikud: "שִׁשָּׁה עָשָׂר",    english: "Sixteen",   emoji: "1️⃣6️⃣", digit: "16", color: "bg-gradient-to-br from-emerald-400 to-emerald-600" },
  { name: "seventeen", hebrew: "שבעה עשר",   hebrewNikud: "שִׁבְעָה עָשָׂר",    english: "Seventeen", emoji: "1️⃣7️⃣", digit: "17", color: "bg-gradient-to-br from-sky-400 to-sky-600" },
  { name: "eighteen",  hebrew: "שמונה עשר",  hebrewNikud: "שְׁמוֹנָה עָשָׂר",   english: "Eighteen",  emoji: "1️⃣8️⃣", digit: "18", color: "bg-gradient-to-br from-blue-500 to-blue-700" },
  { name: "nineteen",  hebrew: "תשעה עשר",   hebrewNikud: "תִּשְׁעָה עָשָׂר",   english: "Nineteen",  emoji: "1️⃣9️⃣", digit: "19", color: "bg-gradient-to-br from-green-500 to-green-700" },
  { name: "twenty",    hebrew: "עשרים",      hebrewNikud: "עֶשְׂרִים",          english: "Twenty",    emoji: "2️⃣0️⃣", digit: "20", color: "bg-gradient-to-br from-purple-500 to-purple-700" },
];
