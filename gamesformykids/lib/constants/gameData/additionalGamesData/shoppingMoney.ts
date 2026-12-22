import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const SHOPPING_MONEY_CONSTANTS: Record<string, BaseGameItem> = {
  COIN_10: { name: "coin-10", hebrew: "עשר אגורות", hebrewNikud: "עֶשֶׂר אֲגוֹרוֹת", english: "10 Agorot", emoji: "🪙", digit: "10", color: "bg-amber-400 text-amber-950" },
  COIN_HALF: { name: "coin-half", hebrew: "חצי שקל", hebrewNikud: "חֲצִי שֶׁקֶל", english: "Half Shekel", emoji: "🪙", digit: "½₪", color: "bg-amber-500 text-amber-950" },
  SHEKEL_1: { name: "shekel-1", hebrew: "שקל", hebrewNikud: "שֶׁקֶל", english: "Shekel", emoji: "🪙", digit: "₪1", color: "bg-yellow-500 text-amber-950" },
  SHEKEL_2: { name: "shekel-2", hebrew: "שני שקלים", hebrewNikud: "שְׁנֵי שְׁקָלִים", english: "2 Shekels", emoji: "🪙", digit: "₪2", color: "bg-yellow-400 text-amber-950" },
  SHEKEL_5: { name: "shekel-5", hebrew: "חמישה שקלים", hebrewNikud: "חֲמִישָׁה שְׁקָלִים", english: "5 Shekels", emoji: "🪙", digit: "₪5", color: "bg-yellow-600 text-amber-950" },
  SHEKEL_10: { name: "shekel-10", hebrew: "עשרה שקלים", hebrewNikud: "עֲשָׂרָה שְׁקָלִים", english: "10 Shekels", emoji: "🪙", digit: "₪10", color: "bg-green-500 text-green-950" },
  SHOPPING_CART: { name: "shopping-cart", hebrew: "עגלת קניות", hebrewNikud: "עֶגְלַת קְנִיּוֹת", english: "Shopping Cart", emoji: "🛒", color: "bg-blue-500" },
  RECEIPT: { name: "receipt", hebrew: "קבלה", hebrewNikud: "קַבָּלָה", english: "Receipt", emoji: "🧾", color: "bg-white" },
  CREDIT_CARD: { name: "credit-card", hebrew: "כרטיס אשראי", hebrewNikud: "כַּרְטִיס אַשְׁרַאי", english: "Credit Card", emoji: "💳", color: "bg-blue-600" },
};

export const SHOPPING_MONEY_ITEMS = createItemsList(SHOPPING_MONEY_CONSTANTS);
