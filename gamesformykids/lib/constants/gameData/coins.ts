import type { BaseGameItem } from '@/lib/types/core/base';
import { createPronunciationDictionary } from '@/lib/constants/core';

export const ISRAELI_COINS: BaseGameItem[] = [
  {
    name: 'coin-10ag',
    hebrew: 'עשר אגורות',
    hebrewNikud: 'עֶשֶׂר אֲגוֹרוֹת',
    english: '10 Agorot',
    emoji: '🪙',
    digit: '10',
    color: 'bg-gradient-to-br from-gray-300 to-gray-500 text-gray-900',
    funFact: 'המטבע הקטן ביותר בישראל',
  },
  {
    name: 'coin-50ag',
    hebrew: 'חמישים אגורות',
    hebrewNikud: 'חֲמִישִׁים אֲגוֹרוֹת',
    english: '50 Agorot',
    emoji: '🪙',
    digit: '50',
    color: 'bg-gradient-to-br from-gray-500 to-gray-700',
    funFact: 'חצי שקל — בדיוק',
  },
  {
    name: 'coin-1nis',
    hebrew: 'שקל אחד',
    hebrewNikud: 'שֶׁקֶל אֶחָד',
    english: '1 Shekel',
    emoji: '🪙',
    digit: '₪1',
    color: 'bg-gradient-to-br from-yellow-300 to-yellow-500 text-amber-950',
    funFact: 'המטבע הבסיסי של ישראל',
  },
  {
    name: 'coin-2nis',
    hebrew: 'שני שקלים',
    hebrewNikud: 'שְׁנֵי שְׁקָלִים',
    english: '2 Shekels',
    emoji: '🪙',
    digit: '₪2',
    color: 'bg-gradient-to-br from-yellow-400 to-amber-500 text-amber-950',
    funFact: 'מטבע כספי עם לב זהב במרכז',
  },
  {
    name: 'coin-5nis',
    hebrew: 'חמישה שקלים',
    hebrewNikud: 'חֲמִישָׁה שְׁקָלִים',
    english: '5 Shekels',
    emoji: '🪙',
    digit: '₪5',
    color: 'bg-gradient-to-br from-amber-400 to-orange-500 text-amber-950',
    funFact: 'מטבע גדול עם ציון לרבית',
  },
  {
    name: 'coin-10nis',
    hebrew: 'עשרה שקלים',
    hebrewNikud: 'עֲשָׂרָה שְׁקָלִים',
    english: '10 Shekels',
    emoji: '🪙',
    digit: '₪10',
    color: 'bg-gradient-to-br from-amber-500 to-yellow-700 text-gray-950',
    funFact: 'המטבע הגדול ביותר בישראל',
  },
];

export const COINS_PRONUNCIATIONS = createPronunciationDictionary(ISRAELI_COINS);
