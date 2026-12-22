import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";
import { hebrewLetterName } from "@/lib/constants/hebrewAlphabet";

// Each card shows the glyph; its spoken name comes from the shared alphabet, so every
// letter game says the same name (בֵּית, צָדִי סוֹפִית, ...).
const letter = (name: string, glyph: string, english: string): BaseGameItem => ({
  name, hebrew: glyph, hebrewNikud: hebrewLetterName(glyph), english, emoji: glyph, color: "",
});

export const LETTER_CONSTANTS: Record<string, BaseGameItem> = {
  ALEF: letter("alef", "א", "A"),
  BET: letter("bet", "ב", "B"),
  GIMEL: letter("gimel", "ג", "G"),
  DALET: letter("dalet", "ד", "D"),
  HEY: letter("hey", "ה", "H"),
  VAV: letter("vav", "ו", "V"),
  ZAYIN: letter("zayin", "ז", "Z"),
  HET: letter("het", "ח", "CH"),
  TET: letter("tet", "ט", "T"),
  YUD: letter("yud", "י", "Y"),
  KAF: letter("kaf", "כ", "K"),
  LAMED: letter("lamed", "ל", "L"),
  MEM: letter("mem", "מ", "M"),
  NUN: letter("nun", "נ", "N"),
  SAMECH: letter("samech", "ס", "S"),
  AYIN: letter("ayin", "ע", "A"),
  PEY: letter("pey", "פ", "P"),
  TZADI: letter("tzadi", "צ", "TZ"),
  KUF: letter("kuf", "ק", "K"),
  RESH: letter("resh", "ר", "R"),
  SHIN: letter("shin", "ש", "SH"),
  TAV: letter("tav", "ת", "T"),
  // Final (sofit) forms — used at the end of a word
  KAF_SOFIT: letter("kaf-sofit", "ך", "K"),
  MEM_SOFIT: letter("mem-sofit", "ם", "M"),
  NUN_SOFIT: letter("nun-sofit", "ן", "N"),
  PEY_SOFIT: letter("pey-sofit", "ף", "P"),
  TZADI_SOFIT: letter("tzadi-sofit", "ץ", "TZ"),
};

export const ALL_LETTERS = createItemsList(LETTER_CONSTANTS);
