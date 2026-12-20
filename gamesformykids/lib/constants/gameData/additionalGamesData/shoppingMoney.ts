import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList, createPronunciationDictionary, DEFAULT_GAME_CONFIG } from "@/lib/constants/core";

export const SHOPPING_MONEY_CONSTANTS: Record<string, BaseGameItem> = {
  COIN_10: { name: "coin-10", hebrew: "עשר אגורות", hebrewNikud: "עֶשֶׂר אֲגוֹרוֹת", english: "10 Agorot", emoji: "🪙", digit: "10", color: "bg-amber-400 text-amber-950", sound: [349, 440, 523] },
  COIN_HALF: { name: "coin-half", hebrew: "חצי שקל", hebrewNikud: "חֲצִי שֶׁקֶל", english: "Half Shekel", emoji: "🪙", digit: "½₪", color: "bg-amber-500 text-amber-950", sound: [392, 494, 587] },
  SHEKEL_1: { name: "shekel-1", hebrew: "שקל", hebrewNikud: "שֶׁקֶל", english: "Shekel", emoji: "🪙", digit: "₪1", color: "bg-yellow-500 text-amber-950", sound: [294, 370, 440] },
  SHEKEL_2: { name: "shekel-2", hebrew: "שני שקלים", hebrewNikud: "שְׁנֵי שְׁקָלִים", english: "2 Shekels", emoji: "🪙", digit: "₪2", color: "bg-yellow-400 text-amber-950", sound: [440, 550, 660] },
  SHEKEL_5: { name: "shekel-5", hebrew: "חמישה שקלים", hebrewNikud: "חֲמִישָׁה שְׁקָלִים", english: "5 Shekels", emoji: "🪙", digit: "₪5", color: "bg-yellow-600 text-amber-950", sound: [330, 415, 494] },
  SHEKEL_10: { name: "shekel-10", hebrew: "עשרה שקלים", hebrewNikud: "עֲשָׂרָה שְׁקָלִים", english: "10 Shekels", emoji: "🪙", digit: "₪10", color: "bg-green-500 text-green-950", sound: [262, 330, 392] },
  SHOPPING_CART: { name: "shopping-cart", hebrew: "עגלת קניות", hebrewNikud: "עֶגְלַת קְנִיּוֹת", english: "Shopping Cart", emoji: "🛒", color: "bg-blue-500", sound: [523, 659, 784] },
  RECEIPT: { name: "receipt", hebrew: "קבלה", hebrewNikud: "קַבָּלָה", english: "Receipt", emoji: "🧾", color: "bg-white", sound: [196, 247, 294] },
  CREDIT_CARD: { name: "credit-card", hebrew: "כרטיס אשראי", hebrewNikud: "כַּרְטִיס אַשְׁרַאי", english: "Credit Card", emoji: "💳", color: "bg-blue-600", sound: [277, 349, 415] },
};

export const SHOPPING_MONEY_ITEMS = createItemsList(SHOPPING_MONEY_CONSTANTS);
export const SHOPPING_MONEY_PRONUNCIATIONS = createPronunciationDictionary(SHOPPING_MONEY_CONSTANTS);
export const SHOPPING_MONEY_CONFIG = {
  ...DEFAULT_GAME_CONFIG,
  title: "משחק קניות וכסף",
  subTitle: "למד על כסף, מחירים וקניות!",
  description: "הכן לעולם הכלכלי היומיומי!",
  instructions: "לחץ על המטבע או הפריט הנכון",
};
