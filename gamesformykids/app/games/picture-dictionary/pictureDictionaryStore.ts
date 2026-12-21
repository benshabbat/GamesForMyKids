'use client';
import { HEBREW_ALPHABET, toRegularLetter } from '@/lib/constants/hebrewAlphabet';
import { makePersistStore } from '@/lib/stores/createStore';
import { GAME_ITEMS_MAP } from '@/lib/constants/gameItemsMap';
import type { BaseGameItem } from '@/lib/types/core/base';
import { RETIRED_GAME_IDS } from '@/lib/registry/gameOverrides';

export interface DictionaryItem extends BaseGameItem {
  category: string;
  categoryLabel: string;
}

export const CATEGORY_LABELS: Record<string, string> = {
  animals: 'חיות', fruits: 'פירות', vegetables: 'ירקות', clothing: 'בגדים',
  colors: 'צבעים', 'smells-tastes': 'ריחות וטעמים',
  weather: 'מזג אוויר', house: 'בית', instruments: 'כלי נגינה', professions: 'מקצועות',
  emotions: 'רגשות', sports: 'ספורט', kitchen: 'מטבח', 'body-parts': 'חלקי גוף',
  family: 'משפחה', dinosaurs: 'דינוזאורים', 'world-food': 'מזון עולמי',
  recycling: 'מחזור', medicine: 'תרופות', 'nature-sounds': 'קולות טבע',
  'seasons-holidays': 'עונות וחגים', 'shopping-money': 'קניות', 'road-safety': 'בטיחות',
  'ocean-life': 'חיי ים', 'garden-plants': 'צמחי גן', 'magic-fairy-tales': 'אגדות',
  'circus-show': 'קרקס', birds: 'ציפורים', 'bugs-insects': 'חרקים',
  superheroes: 'גיבורי על', 'art-craft': 'אמנות', camping: 'טיול',
  'fairy-tale-chars': 'דמויות אגדה', 'days-of-week': 'ימות השבוע',
  'months-of-year': 'חודשי השנה', 'jewish-holidays': 'חגים יהודיים',
  'new-professions': 'מקצועות חדשים', 'advanced-weather': 'מזג אוויר מתקדם',
  'sound-imitation': 'קולות', 'body-movements': 'תנועות גוף',
  'touch-senses': 'מגע וחושים', 'emotional-social': 'רגשות חברתיים',
  'time-clock': 'זמן ושעות', 'climate-planet': 'אקלים', space: 'חלל',
  'solar-system': 'מערכת השמש', vehicles: 'כלי רכב', tools: 'כלים',
  transport: 'תחבורה', 'personal-safety': 'בטיחות אישית',
};

const SKIP_TYPES = new Set([
  'letters', 'phonics', 'numbers', 'shapes', 'colored-shapes', 'math', 'counting',
  'flags', 'car-brands', 'world-landmarks', 'famous-paintings', 'tech-logos',
  'dog-breeds', 'cat-breeds', 'nba-teams', 'exotic-birds', 'butterflies',
  'soccer-logos', 'geography-flags', 'geography-capitals', 'geography-continents',
  'visual-opposites', 'english-cards', 'coins-match', 'ordinals',
  'spatial-concepts', 'number-words', 'advanced-colors', 'logic-games',
  'virtual-reality',
]);


// Retired decks stay out: their cards are either concepts unsuitable for young kids
// ("butterflies in the stomach") or duplicates of a deck that is still live.
const RETIRED: ReadonlySet<string> = new Set(RETIRED_GAME_IDS);

// A word that is in several decks is listed once, under the first deck that has it, so the
// everyday categories go first: a lion is an animal, not a circus act.
const PRIMARY_CATEGORIES = [
  'animals', 'fruits', 'vegetables', 'clothing', 'colors', 'house', 'kitchen', 'body-parts',
  'family', 'transport', 'tools', 'instruments', 'professions', 'sports', 'weather', 'birds',
  'bugs-insects', 'ocean-life', 'garden-plants', 'space', 'solar-system', 'dinosaurs',
];
const categoryRank = (gameType: string): number => {
  const i = PRIMARY_CATEGORIES.indexOf(gameType);
  return i === -1 ? PRIMARY_CATEGORIES.length : i;
};

export function getFirstHebrewLetter(hebrew: string): string {
  const first = hebrew[0] ?? '';
  return toRegularLetter(first);
}

export { HEBREW_ALPHABET };

let _cachedDictionary: DictionaryItem[] | null = null;

export function buildDictionary(): DictionaryItem[] {
  if (_cachedDictionary) return _cachedDictionary;
  const items: DictionaryItem[] = [];
  const seen = new Set<string>();

  // Stable sort: decks outside the primary list keep their map order after it.
  const decks = Object.entries(GAME_ITEMS_MAP).sort(([a], [b]) => categoryRank(a) - categoryRank(b));
  for (const [gameType, gameItems] of decks) {
    if (!gameItems || SKIP_TYPES.has(gameType) || RETIRED.has(gameType)) continue;
    for (const item of gameItems) {
      if (!item.hebrew || !item.emoji) continue;
      const key = item.hebrew;
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({
        ...item,
        category: gameType,
        categoryLabel: CATEGORY_LABELS[gameType] ?? gameType,
      });
    }
  }

  items.sort((a, b) => a.hebrew.localeCompare(b.hebrew, 'he'));
  _cachedDictionary = items;
  return items;
}

export type BrowseMode = 'letter' | 'category' | 'search' | 'collection';

interface State {
  browseMode: BrowseMode;
  selectedLetter: string | null;
  selectedCategory: string | null;
  searchQuery: string;
  expandedItem: DictionaryItem | null;
  collection: DictionaryItem[];
}

interface Actions {
  setBrowseMode: (mode: BrowseMode) => void;
  selectLetter: (letter: string | null) => void;
  selectCategory: (category: string | null) => void;
  setSearchQuery: (q: string) => void;
  expandItem: (item: DictionaryItem) => void;
  closeExpanded: () => void;
  toggleCollection: (item: DictionaryItem) => void;
}

export const usePictureDictionaryStore = makePersistStore<State & Actions>(
  'PictureDictionaryStore',
  'picture-dictionary-collection',
  (set, get) => ({
    browseMode: 'letter',
    selectedLetter: 'א',
    selectedCategory: null,
    searchQuery: '',
    expandedItem: null,
    collection: [],

    setBrowseMode: (mode) => set({ browseMode: mode, expandedItem: null }),
    selectLetter: (letter) => set({ selectedLetter: letter }),
    selectCategory: (category) => set({ selectedCategory: category }),
    setSearchQuery: (q) => set({ searchQuery: q }),
    expandItem: (item) => set({ expandedItem: item }),
    closeExpanded: () => set({ expandedItem: null }),

    toggleCollection: (item) => {
      const { collection } = get();
      const exists = collection.some((c) => c.hebrew === item.hebrew);
      const next = exists
        ? collection.filter((c) => c.hebrew !== item.hebrew)
        : collection.length < 50 ? [...collection, item] : collection;
      set({ collection: next });
    },
  }),
  { partialize: (s) => ({ collection: s.collection }) },
);
