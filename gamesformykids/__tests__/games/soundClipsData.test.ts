import { describe, expect, it } from 'vitest';
import { SOUND_CLIPS } from '@/app/games/sound-quiz/data/soundClips';

const byName = (name: string) => SOUND_CLIPS.find((c) => c.name === name);

describe('sound-quiz clip data', () => {
  it('uses proper Hebrew instrument names', () => {
    // The flute (🪈, Emoji 15) and marimba (no emoji of its own) were swapped
    // for instruments every device can draw.
    expect(byName('בנג\'ו')?.emoji).toBe('🪕');
    expect(byName('פלוט')).toBeUndefined();
    expect(byName('מרמבה')).toBeUndefined();
  });

  it('plays a recording for every clip, never a voice reading out the sound', () => {
    for (const clip of SOUND_CLIPS) {
      expect(clip.sound.file, clip.name).toMatch(/^[a-z_-]+$/);
      expect(clip, clip.name).not.toHaveProperty('soundText');
    }
  });

  it('keeps every category big enough for four answer choices', () => {
    for (const category of ['animals', 'instruments', 'nature', 'household'] as const) {
      expect(SOUND_CLIPS.filter((c) => c.category === category).length, category).toBeGreaterThanOrEqual(4);
    }
  });

  it('gives every clip its own emoji, since the answer buttons show them side by side', () => {
    const emojis = SOUND_CLIPS.map((c) => c.emoji);
    expect(new Set(emojis).size).toBe(emojis.length);
  });

  it('has unique ids and names', () => {
    expect(new Set(SOUND_CLIPS.map((c) => c.id)).size).toBe(SOUND_CLIPS.length);
    expect(new Set(SOUND_CLIPS.map((c) => c.name)).size).toBe(SOUND_CLIPS.length);
  });
});
