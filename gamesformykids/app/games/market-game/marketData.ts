import { wordNikudMap, type HebrewWord } from '@/lib/constants/hebrewWords';
import { countNoun } from '@/lib/utils/speech/hebrewCount';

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

/** Item and customer names whose pointed form TTS gets (the shelf and cards show them plain). */
const SPEECH_WORDS: HebrewWord[] = [
  'תפוח', 'תפוחים', 'בננה', 'בננות', 'תפוז', 'תפוזים', 'ענב', 'ענבים',
  'גזר', 'גזרים', 'עגבנייה', 'עגבניות', 'לימון', 'לימונים', 'אבטיח', 'אבטיחים',
  'נועם', 'איתי', 'יעל', 'עדן', 'ארי', 'תום',
];
const SPEECH_NIKUD = wordNikudMap(SPEECH_WORDS);
const pointed = (word: string): string => SPEECH_NIKUD[word] ?? word;

/** "תפוח אחד", "שתי בננות", "חמישה תפוזים" — number and noun agreeing in gender and number. */
export function quantityPhrase(item: MarketItem, count: number): string {
  return countNoun(count, { one: pointed(item.name), many: pointed(item.plural), feminine: item.feminine });
}

/** What the customer says when they arrive (and when the order card is tapped). */
export function orderSpeech(customer: { name: string; female: boolean; order: { item: MarketItem; count: number } }): string {
  const says  = customer.female ? 'אוֹמֶרֶת' : 'אוֹמֵר';
  const wants = customer.female ? 'רוֹצָה' : 'רוֹצֶה';
  return `${pointed(customer.name)} ${says}: אֲנִי ${wants} ${quantityPhrase(customer.order.item, customer.order.count)}!`;
}
