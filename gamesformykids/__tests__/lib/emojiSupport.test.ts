import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

/**
 * No emoji font ships with the site, so every emoji is drawn by the child's
 * own device. Emoji 14 (2021) and later show as empty boxes on iOS before
 * 15.4 and Android before 12L, which many family tablets still run.
 * This test keeps those emojis out of the source.
 */

/** Code points first added in Emoji 14 or later. */
const NEW_CODE_POINT_RANGES: ReadonlyArray<readonly [number, number]> = [
  [0x1f6d8, 0x1f6d8], [0x1f6dc, 0x1f6df], [0x1f7f0, 0x1f7f0], [0x1f979, 0x1f979],
  [0x1f9cc, 0x1f9cc], [0x1fa75, 0x1fa77], [0x1fa7b, 0x1fa7c], [0x1fa87, 0x1fa8a],
  [0x1fa8e, 0x1fa8f], [0x1faa9, 0x1faaf], [0x1fab7, 0x1fabf], [0x1fac3, 0x1fac6],
  [0x1fac8, 0x1fac8], [0x1facd, 0x1facf], [0x1fad7, 0x1fadc], [0x1fadf, 0x1faea],
  [0x1faef, 0x1faf8],
];

/** Emoji 14+ sequences built only from older code points (VS16 removed). */
const NEW_SEQUENCES: readonly string[] = [
  '\u{1F642}\u{200D}\u{2194}', // head shaking horizontally (Emoji 15.1)
  '\u{1F642}\u{200D}\u{2195}', // head shaking vertically (Emoji 15.1)
  '\u{1F6B6}\u{200D}\u{27A1}', // person walking facing right (Emoji 15.1)
  '\u{1F6B6}\u{200D}\u{2640}\u{200D}\u{27A1}', // woman walking facing right (Emoji 15.1)
  '\u{1F6B6}\u{200D}\u{2642}\u{200D}\u{27A1}', // man walking facing right (Emoji 15.1)
  '\u{1F9CE}\u{200D}\u{27A1}', // person kneeling facing right (Emoji 15.1)
  '\u{1F9CE}\u{200D}\u{2640}\u{200D}\u{27A1}', // woman kneeling facing right (Emoji 15.1)
  '\u{1F9CE}\u{200D}\u{2642}\u{200D}\u{27A1}', // man kneeling facing right (Emoji 15.1)
  '\u{1F9D1}\u{200D}\u{1F9AF}\u{200D}\u{27A1}', // person with white cane facing right (Emoji 15.1)
  '\u{1F468}\u{200D}\u{1F9AF}\u{200D}\u{27A1}', // man with white cane facing right (Emoji 15.1)
  '\u{1F469}\u{200D}\u{1F9AF}\u{200D}\u{27A1}', // woman with white cane facing right (Emoji 15.1)
  '\u{1F9D1}\u{200D}\u{1F9BC}\u{200D}\u{27A1}', // person in motorized wheelchair facing right (Emoji 15.1)
  '\u{1F468}\u{200D}\u{1F9BC}\u{200D}\u{27A1}', // man in motorized wheelchair facing right (Emoji 15.1)
  '\u{1F469}\u{200D}\u{1F9BC}\u{200D}\u{27A1}', // woman in motorized wheelchair facing right (Emoji 15.1)
  '\u{1F9D1}\u{200D}\u{1F9BD}\u{200D}\u{27A1}', // person in manual wheelchair facing right (Emoji 15.1)
  '\u{1F468}\u{200D}\u{1F9BD}\u{200D}\u{27A1}', // man in manual wheelchair facing right (Emoji 15.1)
  '\u{1F469}\u{200D}\u{1F9BD}\u{200D}\u{27A1}', // woman in manual wheelchair facing right (Emoji 15.1)
  '\u{1F3C3}\u{200D}\u{27A1}', // person running facing right (Emoji 15.1)
  '\u{1F3C3}\u{200D}\u{2640}\u{200D}\u{27A1}', // woman running facing right (Emoji 15.1)
  '\u{1F3C3}\u{200D}\u{2642}\u{200D}\u{27A1}', // man running facing right (Emoji 15.1)
  '\u{1F9D1}\u{200D}\u{1FA70}', // ballet dancer (Emoji 17.0)
  '\u{1F9D1}\u{200D}\u{1F9D1}\u{200D}\u{1F9D2}', // family adult, adult, child (Emoji 15.1)
  '\u{1F9D1}\u{200D}\u{1F9D1}\u{200D}\u{1F9D2}\u{200D}\u{1F9D2}', // family adult, adult, child, child (Emoji 15.1)
  '\u{1F9D1}\u{200D}\u{1F9D2}', // family adult, child (Emoji 15.1)
  '\u{1F9D1}\u{200D}\u{1F9D2}\u{200D}\u{1F9D2}', // family adult, child, child (Emoji 15.1)
  '\u{1F426}\u{200D}\u{2B1B}', // black bird (Emoji 15.0)
  '\u{1F426}\u{200D}\u{1F525}', // phoenix (Emoji 15.1)
  '\u{1F34B}\u{200D}\u{1F7E9}', // lime (Emoji 15.1)
  '\u{1F344}\u{200D}\u{1F7EB}', // brown mushroom (Emoji 15.1)
  '\u{26D3}\u{200D}\u{1F4A5}', // broken chain (Emoji 15.1)
  '\u{1F1E8}\u{1F1F6}', // flag Sark (Emoji 16.0)
];

const ROOTS = ['app', 'lib', 'components', 'hooks'];
const SOURCE = /\.(ts|tsx|js|jsx|json)$/;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return SOURCE.test(name) ? [path] : [];
  });
}

function isNewCodePoint(cp: number): boolean {
  return NEW_CODE_POINT_RANGES.some(([from, to]) => cp >= from && cp <= to);
}

function newEmojiIn(text: string): string[] {
  const found = new Set<string>();
  for (const ch of text) {
    if (isNewCodePoint(ch.codePointAt(0)!)) found.add(ch);
  }
  const plain = text.replaceAll('\uFE0F', '');
  for (const seq of NEW_SEQUENCES) if (plain.includes(seq)) found.add(seq);
  return [...found];
}

describe('emoji support on older devices', () => {
  it('flags an Emoji 14+ character and sequence', () => {
    expect(newEmojiIn('בועות 🫧')).toEqual(['🫧']);
    expect(newEmojiIn('עורב 🐦‍⬛')).toEqual(['\u{1F426}\u{200D}\u{2B1B}']);
    expect(newEmojiIn('🐦 🐴 🧼 💗 🪙')).toEqual([]);
  });

  it('uses no Emoji 14+ emoji in app, lib, components or hooks', () => {
    const cwd = process.cwd();
    const offenders = ROOTS.flatMap(sourceFiles).flatMap((file) => {
      const hits = newEmojiIn(readFileSync(file, 'utf8'));
      return hits.length ? [`${relative(cwd, file)}: ${hits.join(' ')}`] : [];
    });
    expect(offenders).toEqual([]);
  });
});
