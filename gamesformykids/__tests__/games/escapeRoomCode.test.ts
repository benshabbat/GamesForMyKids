import { describe, expect, it } from 'vitest';
import { ROOMS, getCodeSlots } from '@/app/games/escape-room/components/puzzleData';

describe('escape room door code', () => {
  const room = ROOMS.find(r => r.id === 'bedroom')!;
  const puzzles = room.hotspots.filter(h => h.puzzle);

  it('puts each digit in its hotspot\'s slot regardless of solve order', () => {
    // Solve the last puzzle first
    const solved = new Set([puzzles[3]!.id]);
    const slots = getCodeSlots(room, solved);
    expect(slots).toEqual([null, null, null, puzzles[3]!.puzzle!.digit]);

    solved.add(puzzles[0]!.id);
    expect(getCodeSlots(room, solved)).toEqual([puzzles[0]!.puzzle!.digit, null, null, puzzles[3]!.puzzle!.digit]);
  });

  it('shows the complete code in door order once everything is solved', () => {
    const solved = new Set(puzzles.map(p => p.id).reverse());
    expect(getCodeSlots(room, solved).join('')).toBe(puzzles.map(p => p.puzzle!.digit).join(''));
  });

  it('the success messages announce the slot the digit belongs to', () => {
    const ordinals = ['ראשונה', 'שנייה', 'שלישית', 'רביעית'];
    puzzles.forEach((p, i) => {
      expect(p.puzzle!.successMessage).toContain(`ספרה ${ordinals[i]}`);
    });
  });

  it('keeps emoji and text consistent for the lamp and rug', () => {
    const bedroom = room.hotspots;
    const lamp = bedroom.find(h => h.id === 'lamp')!;
    const rug = bedroom.find(h => h.id === 'rug')!;
    expect(lamp.emoji).not.toBe('🪔');
    expect(lamp.funMessage).not.toContain('נֵר');
    expect(rug.emoji).not.toBe('🎽');
  });
});
