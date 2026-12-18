import type { BaseGameItem } from '@/lib/types/core/base';
import { LETTER_PICTURE_WORDS } from '@/lib/constants/hebrewWords';

/**
 * Hebrew phonics as a card game: the child sees and hears a picture word
 * ("מֵאֵיזוֹ אוֹת מַתְחִילָה הַמִּלָּה בַּיִת?") and taps the letter it starts with.
 * Each card is a letter; its emoji is the picture word shown in the challenge.
 */

/**
 * Letters a child cannot tell apart by ear in modern Hebrew. Letters in one group never
 * share a round, since both would be right answers.
 */
export const SAME_SOUND_GROUPS: readonly (readonly string[])[] = [
  ['א', 'ע'],
  ['ט', 'ת'],
  ['כ', 'ק', 'ח'],
  ['ב', 'ו'],
  ['ס', 'ש'],
];

/** Per letter: its English name and its sound as taught in kindergarten, the letter with kamatz ("בָּ"). */
const LETTERS: Record<string, { name: string; syllable: string }> = {
  א: { name: 'Alef', syllable: 'אָ' },
  ב: { name: 'Bet', syllable: 'בָּ' },
  ג: { name: 'Gimel', syllable: 'גָּ' },
  ד: { name: 'Dalet', syllable: 'דָּ' },
  ה: { name: 'He', syllable: 'הָ' },
  ו: { name: 'Vav', syllable: 'וָ' },
  ז: { name: 'Zayin', syllable: 'זָ' },
  ח: { name: 'Het', syllable: 'חָ' },
  ט: { name: 'Tet', syllable: 'טָ' },
  י: { name: 'Yod', syllable: 'יָ' },
  כ: { name: 'Kaf', syllable: 'כָּ' },
  ל: { name: 'Lamed', syllable: 'לָ' },
  מ: { name: 'Mem', syllable: 'מָ' },
  נ: { name: 'Nun', syllable: 'נָ' },
  ס: { name: 'Samekh', syllable: 'סָ' },
  ע: { name: 'Ayin', syllable: 'עָ' },
  פ: { name: 'Pe', syllable: 'פָּ' },
  צ: { name: 'Tsadi', syllable: 'צָ' },
  ק: { name: 'Qof', syllable: 'קָ' },
  ר: { name: 'Resh', syllable: 'רָ' },
  ש: { name: 'Shin', syllable: 'שָׁ' },
  ת: { name: 'Tav', syllable: 'תָּ' },
};

// One colour per sound group (full class names, so Tailwind keeps them).
const GROUP_COLOURS = [
  'bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-lime-600', 'bg-green-500', 'bg-emerald-500',
  'bg-teal-500', 'bg-cyan-600', 'bg-sky-500', 'bg-blue-500', 'bg-indigo-500', 'bg-violet-500',
  'bg-purple-500', 'bg-fuchsia-500', 'bg-pink-500', 'bg-rose-500',
] as const;

const groupOf = (letter: string) => SAME_SOUND_GROUPS.find((g) => g.includes(letter))?.[0] ?? letter;
const groups = [...new Set(LETTER_PICTURE_WORDS.map(({ letter }) => groupOf(letter)))];

const prompts: Record<string, string> = {};

// Picture and word come from the shared letter-picture list, so the emoji on screen is the word read aloud.
export const PHONICS_ITEMS: BaseGameItem[] = LETTER_PICTURE_WORDS.map(({ letter, word, emoji }) => {
  const info = LETTERS[letter];
  if (!info) throw new Error(`phonics: no entry for letter ${letter}`);
  const name = `phonics-${info.name.toLowerCase()}`;
  const group = groupOf(letter);
  prompts[name] = `מֵאֵיזוֹ אוֹת מַתְחִילָה הַמִּלָּה ${word}?`;
  return {
    name,
    hebrew: letter,
    hebrewNikud: info.syllable,
    english: info.name,
    emoji,
    color: GROUP_COLOURS[groups.indexOf(group) % GROUP_COLOURS.length] ?? 'bg-blue-500',
    group,
  };
});

/** What the game asks aloud for each card: "מֵאֵיזוֹ אוֹת מַתְחִילָה הַמִּלָּה בַּיִת?". */
export const PHONICS_PROMPTS: Readonly<Record<string, string>> = prompts;
