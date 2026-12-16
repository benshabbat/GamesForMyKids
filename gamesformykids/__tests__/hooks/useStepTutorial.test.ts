// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useStepTutorial } from '@/hooks/shared/ui/useStepTutorial';

const KEY = 'gfk_tutorial_test';

beforeEach(() => {
  localStorage.clear();
});

describe('useStepTutorial', () => {
  it('shows on a first visit and walks forward and back through the steps', () => {
    const { result } = renderHook(() => useStepTutorial(KEY, 3));
    expect(result.current.visible).toBe(true);
    expect(result.current.step).toBe(0);

    act(() => result.current.prev());
    expect(result.current.step).toBe(0); // never below the first step

    act(() => result.current.next());
    act(() => result.current.next());
    expect(result.current.step).toBe(2);

    act(() => result.current.prev());
    expect(result.current.step).toBe(1);
  });

  it('closes and remembers it was seen after the last step', () => {
    const { result } = renderHook(() => useStepTutorial(KEY, 2));
    act(() => result.current.next());
    act(() => result.current.next());
    expect(result.current.visible).toBe(false);
    expect(localStorage.getItem(KEY)).toBe('1');
  });

  it('skipping also remembers it, so the next visit does not show it', () => {
    const first = renderHook(() => useStepTutorial(KEY, 3));
    act(() => first.result.current.close());
    expect(first.result.current.visible).toBe(false);

    const second = renderHook(() => useStepTutorial(KEY, 3));
    expect(second.result.current.visible).toBe(false);
  });

  it('keeps separate tutorials apart', () => {
    localStorage.setItem('gfk_tutorial_other', '1');
    const { result } = renderHook(() => useStepTutorial(KEY, 3));
    expect(result.current.visible).toBe(true);
  });
});
