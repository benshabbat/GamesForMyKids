import { BaseGameItem } from "@/lib/types/core/base";
import { createGameConfig, createItemsList, createPronunciationDictionary } from "@/lib/constants/core";
import { hebrewLetterName } from "@/lib/constants/hebrewAlphabet";

// Each card shows the glyph; its spoken name comes from the shared alphabet, so every
// letter game says the same name (בֵּית, צָדִי סוֹפִית, ...).
const letter = (name: string, glyph: string, english: string, sound: number[]): BaseGameItem => ({
  name, hebrew: glyph, hebrewNikud: hebrewLetterName(glyph), english, emoji: glyph, color: "", sound,
});

export const LETTER_CONSTANTS: Record<string, BaseGameItem> = {
  ALEF: letter("alef", "א", "A", [440, 550, 660]),
  BET: letter("bet", "ב", "B", [494, 588, 740]),
  GIMEL: letter("gimel", "ג", "G", [523, 659, 784]),
  DALET: letter("dalet", "ד", "D", [587, 740, 880]),
  HEY: letter("hey", "ה", "H", [659, 831, 988]),
  VAV: letter("vav", "ו", "V", [392, 494, 622]),
  ZAYIN: letter("zayin", "ז", "Z", [349, 440, 523]),
  HET: letter("het", "ח", "CH", [330, 415, 494]),
  TET: letter("tet", "ט", "T", [294, 370, 440]),
  YUD: letter("yud", "י", "Y", [277, 349, 415]),
  KAF: letter("kaf", "כ", "K", [262, 330, 392]),
  LAMED: letter("lamed", "ל", "L", [247, 311, 370]),
  MEM: letter("mem", "מ", "M", [233, 294, 349]),
  NUN: letter("nun", "נ", "N", [220, 277, 330]),
  SAMECH: letter("samech", "ס", "S", [208, 262, 311]),
  AYIN: letter("ayin", "ע", "A", [196, 247, 294]),
  PEY: letter("pey", "פ", "P", [185, 233, 277]),
  TZADI: letter("tzadi", "צ", "TZ", [175, 220, 262]),
  KUF: letter("kuf", "ק", "K", [165, 208, 247]),
  RESH: letter("resh", "ר", "R", [156, 196, 233]),
  SHIN: letter("shin", "ש", "SH", [147, 185, 220]),
  TAV: letter("tav", "ת", "T", [139, 175, 208]),
  // Final (sofit) forms — used at the end of a word
  KAF_SOFIT: letter("kaf-sofit", "ך", "K", [262, 330, 392]),
  MEM_SOFIT: letter("mem-sofit", "ם", "M", [233, 294, 349]),
  NUN_SOFIT: letter("nun-sofit", "ן", "N", [220, 277, 330]),
  PEY_SOFIT: letter("pey-sofit", "ף", "P", [185, 233, 277]),
  TZADI_SOFIT: letter("tzadi-sofit", "ץ", "TZ", [175, 220, 262]),
};

export const ALL_LETTERS = createItemsList(LETTER_CONSTANTS);

// Reading out the bare glyph (e.g. "ב") often comes out unclear or silent in Hebrew TTS,
// since several letters are also one-letter words/prefixes. Speak the full letter name
// (each letter's hebrewNikud) instead.
export const LETTER_HEBREW_PRONUNCIATIONS = createPronunciationDictionary(LETTER_CONSTANTS);

export const LETTER_GAME_CONSTANTS = createGameConfig(6, 2, 3);
