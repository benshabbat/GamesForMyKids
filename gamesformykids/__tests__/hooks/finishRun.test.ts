import { describe, it, expect, vi, afterEach } from 'vitest';
import { finishRun } from '@/hooks/canvas';

type SaveRef = Parameters<typeof finishRun>[1];

afterEach(() => { vi.useRealTimers(); });

describe('finishRun', () => {
  it('moves the run out of playing, saves once and runs onEnd', () => {
    vi.useFakeTimers();
    vi.setSystemTime(10_000);
    const save = vi.fn();
    const onEnd = vi.fn();
    const s = { phase: 'playing', startTime: 4_000 };

    const ended = finishRun(s, { current: save } as unknown as SaveRef, { score: 30, level: 2, onEnd });

    expect(ended).toBe(true);
    expect(s.phase).toBe('dead');
    expect(save).toHaveBeenCalledExactlyOnceWith({ score: 30, level: 2, durationSeconds: 6 });
    expect(onEnd).toHaveBeenCalledOnce();
  });

  it('uses the given end phase and defaults the level to 1', () => {
    const save = vi.fn();
    const s = { phase: 'playing', startTime: Date.now() };
    finishRun(s, { current: save } as unknown as SaveRef, { score: 5, endPhase: 'result' });
    expect(s.phase).toBe('result');
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ score: 5, level: 1 }));
  });

  it('is a no-op when the run already ended (two end conditions in one tick)', () => {
    const save = vi.fn();
    const onEnd = vi.fn();
    const ref = { current: save } as unknown as SaveRef;
    const s = { phase: 'playing', startTime: Date.now() };

    expect(finishRun(s, ref, { score: 10, onEnd })).toBe(true);
    expect(finishRun(s, ref, { score: 10, onEnd })).toBe(false);

    expect(save).toHaveBeenCalledOnce();
    expect(onEnd).toHaveBeenCalledOnce();
  });

  it('does nothing outside the playing phase', () => {
    const save = vi.fn();
    const s = { phase: 'menu', startTime: 0 };
    expect(finishRun(s, { current: save } as unknown as SaveRef, { score: 1 })).toBe(false);
    expect(save).not.toHaveBeenCalled();
  });
});
