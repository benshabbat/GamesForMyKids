// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { completionPhaseOf } from '@/app/games/letter-grow/useLetterGrowGame';

type Phase = Parameters<typeof completionPhaseOf>[0];

/** Runs the hook's completion tracking through a sequence of phases; returns the save mock. */
function play(phases: Phase[]) {
  const save = vi.fn();
  const saveRef = { current: save };
  const { rerender } = renderHook(({ phase }: { phase: Phase }) =>
    usePhaseGameCompletion(completionPhaseOf(phase), saveRef, () => ({ score: 70, level: 1 })),
  { initialProps: { phase: phases[0]! } });
  phases.slice(1).forEach(phase => rerender({ phase }));
  return save;
}

describe('letter-grow result saving', () => {
  it('saves a won game (the last round ends evolving → result) exactly once', () => {
    const save = play(['menu', 'playing', 'evolving', 'playing', 'evolving', 'playing', 'evolving', 'result']);
    expect(save).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ score: 70, level: 1 }));
  });

  it('still saves a lost game (playing → result) once', () => {
    const save = play(['menu', 'playing', 'evolving', 'playing', 'result']);
    expect(save).toHaveBeenCalledTimes(1);
  });
});
