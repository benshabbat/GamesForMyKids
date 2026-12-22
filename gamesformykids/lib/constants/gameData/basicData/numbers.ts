import { BaseGameItem } from "@/lib/types/core/base";

export const NUMBER_CONSTANTS: Record<string, BaseGameItem> = {
  ZERO: { name: "zero", hebrew: "אפס", hebrewNikud: "אֶפֶס", english: "Zero", emoji: "0️⃣", digit: "0", color: "bg-gradient-to-br from-slate-400 to-slate-600" },
  ONE: { name: "one", hebrew: "אחת", hebrewNikud: "אַחַת", english: "One", emoji: "1️⃣", digit: "1", color: "bg-gradient-to-br from-blue-400 to-blue-600" },
  TWO: { name: "two", hebrew: "שתיים", hebrewNikud: "שְׁתַּיִם", english: "Two", emoji: "2️⃣", digit: "2", color: "bg-gradient-to-br from-green-400 to-green-600" },
  THREE: { name: "three", hebrew: "שלוש", hebrewNikud: "שָׁלוֹשׁ", english: "Three", emoji: "3️⃣", digit: "3", color: "bg-gradient-to-br from-yellow-400 to-yellow-600" },
  FOUR: { name: "four", hebrew: "ארבע", hebrewNikud: "אַרְבַּע", english: "Four", emoji: "4️⃣", digit: "4", color: "bg-gradient-to-br from-orange-400 to-orange-600" },
  FIVE: { name: "five", hebrew: "חמש", hebrewNikud: "חָמֵשׁ", english: "Five", emoji: "5️⃣", digit: "5", color: "bg-gradient-to-br from-red-400 to-red-600" },
  SIX: { name: "six", hebrew: "שש", hebrewNikud: "שֵׁשׁ", english: "Six", emoji: "6️⃣", digit: "6", color: "bg-gradient-to-br from-purple-400 to-purple-600" },
  SEVEN: { name: "seven", hebrew: "שבע", hebrewNikud: "שֶׁבַע", english: "Seven", emoji: "7️⃣", digit: "7", color: "bg-gradient-to-br from-pink-400 to-pink-600" },
  EIGHT: { name: "eight", hebrew: "שמונה", hebrewNikud: "שְׁמוֹנֶה", english: "Eight", emoji: "8️⃣", digit: "8", color: "bg-gradient-to-br from-cyan-400 to-cyan-600" },
  NINE: { name: "nine", hebrew: "תשע", hebrewNikud: "תֵּשַׁע", english: "Nine", emoji: "9️⃣", digit: "9", color: "bg-gradient-to-br from-teal-400 to-teal-600" },
  TEN: { name: "ten", hebrew: "עשר", hebrewNikud: "עֶשֶׂר", english: "Ten", emoji: "🔟", digit: "10", color: "bg-gradient-to-br from-indigo-400 to-indigo-600" }
};

export const ALL_NUMBERS = Object.values(NUMBER_CONSTANTS);
