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
    tts: ['אחד', 'שניים', 'שלוש', 'ארבע', 'חמש', 'שש'],
  },
  letters: {
    faces: HEBREW_ALPHABET.slice(0, 6),
    label: 'אותיות',
    emoji: '🔤',
    tts: HEBREW_ALPHABET.slice(0, 6).map(hebrewLetterName),
  },
  colors: {
    faces: ['🔴', '🟠', '🟡', '🟢', '🔵', '🟣'],
    label: 'צבעים',
    emoji: '🎨',
    tts: ['אדום', 'כתום', 'צהוב', 'ירוק', 'כחול', 'סגול'],
  },
  animals: {
    faces: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊'],
    label: 'חיות',
    emoji: '🐾',
    tts: ['כלב', 'חתול', 'עכבר', 'אוגר', 'ארנב', 'שועל'],
  },
};

export const DICE_KEYS: DiceType[] = ['numbers', 'letters', 'colors', 'animals'];

export const DICE_COUNTS = [1, 2, 3] as const;
