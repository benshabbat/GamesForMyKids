import { HEBREW_ALPHABET, hebrewLetterName } from '@/lib/constants/hebrewAlphabet';

export type DiceType = 'numbers' | 'letters' | 'colors' | 'animals';

interface DiceDefinition {
  faces: string[];
  label: string;
  emoji: string;
  /** What is spoken for each face, index-aligned with `faces`. */
  tts: string[];
}

export const DICE_TYPES: Record<DiceType, DiceDefinition> = {
  numbers: {
    faces: ['1', '2', '3', '4', '5', '6'],
    label: 'מספרים',
    emoji: '🔢',
    tts: ['אַחַת', 'שְׁתַּיִם', 'שָׁלוֹשׁ', 'אַרְבַּע', 'חָמֵשׁ', 'שֵׁשׁ'],
  },
  letters: {
    faces: HEBREW_ALPHABET.slice(0, 6),
    label: 'אותיות',
    emoji: 'א',
    tts: HEBREW_ALPHABET.slice(0, 6).map(hebrewLetterName),
  },
  colors: {
    faces: ['🔴', '🟠', '🟡', '🟢', '🔵', '🟣'],
    label: 'צבעים',
    emoji: '🎨',
    tts: ['אָדֹם', 'כָּתֹם', 'צָהֹב', 'יָרֹק', 'כָּחֹל', 'סָגֹל'],
  },
  animals: {
    faces: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊'],
    label: 'חיות',
    emoji: '🐾',
    tts: ['כֶּלֶב', 'חָתוּל', 'עַכְבָּר', 'אוֹגֵר', 'אַרְנָב', 'שׁוּעָל'],
  },
};

export const DICE_KEYS: DiceType[] = ['numbers', 'letters', 'colors', 'animals'];

export const DICE_COUNTS = [1, 2, 3] as const;
