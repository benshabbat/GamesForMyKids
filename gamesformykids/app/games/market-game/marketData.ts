export interface MarketItem {
  id: string;
  /** Singular, as shown on the shelf. */
  name: string;
  /** Plural, for spoken orders of 2 or more ("שלושה תפוחים"). */
  plural: string;
  /** Grammatical gender of the noun — the spoken number agrees with it. */
  feminine: boolean;
  emoji: string;
}

export const ITEMS_FOR_SHELF: MarketItem[] = [
  { id: 'apple',      name: 'תפוח',      plural: 'תפוחים',   feminine: false, emoji: '🍎' },
  { id: 'banana',     name: 'בננה',      plural: 'בננות',    feminine: true,  emoji: '🍌' },
  { id: 'orange',     name: 'תפוז',      plural: 'תפוזים',   feminine: false, emoji: '🍊' },
  { id: 'grape',      name: 'ענב',       plural: 'ענבים',    feminine: false, emoji: '🍇' },
  { id: 'carrot',     name: 'גזר',       plural: 'גזרים',    feminine: false, emoji: '🥕' },
  { id: 'tomato',     name: 'עגבנייה',   plural: 'עגבניות',  feminine: true,  emoji: '🍅' },
  { id: 'lemon',      name: 'לימון',     plural: 'לימונים',  feminine: false, emoji: '🍋' },
  { id: 'watermelon', name: 'אבטיח',     plural: 'אבטיחים',  feminine: false, emoji: '🍉' },
];

export interface CustomerProfile {
  emoji: string;
  name: string;
  /** Picks "אוֹמֶרֶת / רוֹצָה" instead of "אוֹמֵר / רוֹצֶה". */
  female: boolean;
}

/** Each name matches its emoji (a boy's name on 👦, a girl's on 👧, …). */
export const CUSTOMERS: CustomerProfile[] = [
  { emoji: '👦', name: 'נועם', female: false },
  { emoji: '👧', name: 'מיה',  female: true },
  { emoji: '👴', name: 'איתי', female: false },
  { emoji: '👵', name: 'יעל',  female: true },
  { emoji: '🧒', name: 'עדן',  female: false },
  { emoji: '🧑', name: 'לי',   female: true },
  { emoji: '👱', name: 'ארי',  female: false },
  { emoji: '🧔', name: 'תום',  female: false },
];

// Counted-noun forms with nikud, for TTS. 1 follows the noun ("תפוח אחד"); 2 is the
// construct form before it ("שני תפוחים", "שתי בננות"); the rest precede the plural noun.
const MASCULINE: Record<number, string> = {
  1: 'אֶחָד', 2: 'שְׁנֵי', 3: 'שְׁלוֹשָׁה', 4: 'אַרְבָּעָה', 5: 'חֲמִשָּׁה',
  6: 'שִׁשָּׁה', 7: 'שִׁבְעָה', 8: 'שְׁמוֹנָה', 9: 'תִּשְׁעָה', 10: 'עֲשָׂרָה',
  11: 'אַחַד עָשָׂר', 12: 'שְׁנֵים עָשָׂר', 13: 'שְׁלוֹשָׁה עָשָׂר', 14: 'אַרְבָּעָה עָשָׂר',
  15: 'חֲמִשָּׁה עָשָׂר', 16: 'שִׁשָּׁה עָשָׂר', 17: 'שִׁבְעָה עָשָׂר', 18: 'שְׁמוֹנָה עָשָׂר',
  19: 'תִּשְׁעָה עָשָׂר', 20: 'עֶשְׂרִים',
};

const FEMININE: Record<number, string> = {
  1: 'אַחַת', 2: 'שְׁתֵּי', 3: 'שָׁלוֹשׁ', 4: 'אַרְבַּע', 5: 'חָמֵשׁ',
  6: 'שֵׁשׁ', 7: 'שֶׁבַע', 8: 'שְׁמוֹנֶה', 9: 'תֵּשַׁע', 10: 'עֶשֶׂר',
  11: 'אַחַת עֶשְׂרֵה', 12: 'שְׁתֵּים עֶשְׂרֵה', 13: 'שְׁלוֹשׁ עֶשְׂרֵה', 14: 'אַרְבַּע עֶשְׂרֵה',
  15: 'חֲמֵשׁ עֶשְׂרֵה', 16: 'שֵׁשׁ עֶשְׂרֵה', 17: 'שְׁבַע עֶשְׂרֵה', 18: 'שְׁמוֹנֶה עֶשְׂרֵה',
  19: 'תְּשַׁע עֶשְׂרֵה', 20: 'עֶשְׂרִים',
};

/** Pointed forms of the item and customer names, for TTS only (the shelf and cards show them plain). */
const SPEECH_NIKUD: Record<string, string> = {
  'תפוח': 'תַּפּוּחַ', 'תפוחים': 'תַּפּוּחִים', 'בננה': 'בָּנָנָה', 'בננות': 'בָּנָנוֹת',
  'תפוז': 'תַּפּוּז', 'תפוזים': 'תַּפּוּזִים', 'ענב': 'עֵנָב', 'ענבים': 'עֲנָבִים',
  'גזר': 'גֶּזֶר', 'גזרים': 'גְּזָרִים', 'עגבנייה': 'עַגְבָנִיָּה', 'עגבניות': 'עַגְבָנִיּוֹת',
  'לימון': 'לִימוֹן', 'לימונים': 'לִימוֹנִים', 'אבטיח': 'אֲבַטִּיחַ', 'אבטיחים': 'אֲבַטִּיחִים',
  'נועם': 'נֹעַם', 'איתי': 'אִיתַי', 'יעל': 'יָעֵל', 'עדן': 'עֵדֶן', 'ארי': 'אֲרִי', 'תום': 'תּוֹם',
};
const pointed = (word: string): string => SPEECH_NIKUD[word] ?? word;

/** "תפוח אחד", "שתי בננות", "חמישה תפוזים" — number and noun agreeing in gender and number. */
export function quantityPhrase(item: MarketItem, count: number): string {
  const number = (item.feminine ? FEMININE : MASCULINE)[count] ?? String(count);
  return count === 1 ? `${pointed(item.name)} ${number}` : `${number} ${pointed(item.plural)}`;
}

/** What the customer says when they arrive (and when the order card is tapped). */
export function orderSpeech(customer: { name: string; female: boolean; order: { item: MarketItem; count: number } }): string {
  const says  = customer.female ? 'אוֹמֶרֶת' : 'אוֹמֵר';
  const wants = customer.female ? 'רוֹצָה' : 'רוֹצֶה';
  return `${pointed(customer.name)} ${says}: אֲנִי ${wants} ${quantityPhrase(customer.order.item, customer.order.count)}!`;
}
