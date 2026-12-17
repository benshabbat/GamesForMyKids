// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useHebrewLetterPractice } from '@/app/games/hebrew-letters/hooks/useHebrewLetterPractice';
import { hebrewLetters } from '@/app/games/hebrew-letters/constants/hebrewLetters';
import { useHebrewLettersStore, getLetterProgress } from '@/app/games/hebrew-letters/store/hebrewLettersStore';
import { PRACTICE_STEPS } from '@/app/games/hebrew-letters/constants/hebrewLettersConstants';

describe('hebrew-letters practice progress', () => {
  it('walks through the steps and marks the letter as completed on the last one', () => {
    const letter = hebrewLetters[0]!;
    const { result } = renderHook(() => useHebrewLetterPractice(letter));
    expect(result.current.isLetterCompleted).toBe(false);

    for (let i = 0; i < PRACTICE_STEPS.length - 1; i++) {
      act(() => result.current.finishStep());
      expect(result.current.currentStepInfo.stepIndex).toBe(i + 1);
    }
    expect(useHebrewLettersStore.getState().completedLetters.has(letter.name)).toBe(false);

    act(() => result.current.finishStep());
    expect(result.current.isLetterCompleted).toBe(true);
    expect(getLetterProgress(letter.name)).toBe(100);
  });
});
