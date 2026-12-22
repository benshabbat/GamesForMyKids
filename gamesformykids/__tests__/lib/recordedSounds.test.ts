import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { ITEM_SOUNDS, SOUNDS } from '@/lib/constants/recordedSounds';
import { SOUND_CLIPS } from '@/app/games/sound-quiz/data/soundClips';
import { NATURE_SOUNDS_ITEMS } from '@/lib/constants/gameData/additionalGamesData/natureSounds';
import { SOUND_IMITATION_ITEMS } from '@/lib/constants/gameData/innovativeData/soundImitation';

const SOUNDS_DIR = join(process.cwd(), 'public', 'sounds');

describe('recorded sounds', () => {
  it('has a file in public/sounds for every sound', () => {
    for (const [key, sound] of Object.entries(SOUNDS)) {
      expect(existsSync(join(SOUNDS_DIR, `${sound.file}.mp3`)), key).toBe(true);
    }
  });

  it('gives every card of the two sound card games a recording', () => {
    // Without one the game would fall silent; it must never read out the answer instead.
    for (const item of [...NATURE_SOUNDS_ITEMS, ...SOUND_IMITATION_ITEMS]) {
      expect(ITEM_SOUNDS[item.name], item.name).toBeDefined();
    }
  });

  it('only uses sounds from the shared list', () => {
    const known = new Set(Object.values(SOUNDS));
    for (const sound of [...Object.values(ITEM_SOUNDS), ...SOUND_CLIPS.map((c) => c.sound)]) {
      expect(known.has(sound as (typeof SOUNDS)[keyof typeof SOUNDS]), sound.file).toBe(true);
    }
  });

  it('credits every file it ships, and ships no unused file', () => {
    const files = readdirSync(SOUNDS_DIR).filter((f) => f.endsWith('.mp3'));
    const credits = readFileSync(join(SOUNDS_DIR, 'CREDITS.md'), 'utf8');
    const used = new Set(Object.values(SOUNDS).map((s) => `${s.file}.mp3`));
    for (const file of files) {
      expect(credits, file).toContain(`\`${file}\``);
      expect(used.has(file), file).toBe(true);
    }
    expect(credits).toContain('MIT License');
  });
});
