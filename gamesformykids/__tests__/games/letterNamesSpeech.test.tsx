// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';

const { speakHebrew } = vi.hoisted(() => ({ speakHebrew: vi.fn(async () => {}) }));
vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => ({ speakHebrew }));
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResultRef: { current: vi.fn() } }),
}));

import { HEBREW_ALPHABET, HEBREW_LETTER_NAMES, hebrewLetterName } from '@/lib/constants/hebrewAlphabet';
import { hebrewLetters } from '@/app/games/hebrew-letters/constants/hebrewLetters';
import { useHangmanStore } from '@/app/games/hangman/hangmanStore';
import { useHangman } from '@/app/games/hangman/useHangman';
import { useWordMaze, GRID_SIZE } from '@/app/games/word-maze/useWordMaze';

const NIKUD = /[\u05B0-\u05C7]/;

describe('shared Hebrew letter names', () => {
  it('names every letter of the alphabet, pointed', () => {
    expect(Object.keys(HEBREW_LETTER_NAMES)).toEqual([...HEBREW_ALPHABET]);
    for (const letter of HEBREW_ALPHABET) expect(hebrewLetterName(letter), letter).toMatch(NIKUD);
  });

  it('is the one map hebrew-letters speaks from too', () => {
    for (const l of hebrewLetters) expect(l.pronunciationNikud, l.letter).toBe(hebrewLetterName(l.letter));
  });

  it('names final forms as such and leaves non-letters alone', () => {
    expect(hebrewLetterName('ב')).toBe('בֵּית');
    expect(hebrewLetterName('ם')).toBe('מֵם סוֹפִית');
    expect(hebrewLetterName('ן')).toBe('נוּן סוֹפִית');
    expect(hebrewLetterName('?')).toBe('?');
  });
});

describe('hangman letter speech', () => {
  beforeEach(() => {
    speakHebrew.mockClear();
    useHangmanStore.setState({
      phase: 'playing', categoryName: 'test', entry: { word: 'בית', hint: '' }, guessed: new Set(), wrongCount: 0,
    });
  });

  it('says the letter name, not the bare letter, for a correct guess', () => {
    const { result } = renderHook(() => useHangman());
    act(() => result.current.handleGuess('ב'));
    expect(speakHebrew).toHaveBeenCalledWith('בֵּית', { interrupt: true });
    expect(speakHebrew).not.toHaveBeenCalledWith('ב');
  });
});

describe('word-maze letter speech', () => {
  beforeEach(() => speakHebrew.mockClear());

  it('names the letters of the word when it starts, and each letter as it is collected', () => {
    const { result } = renderHook(() => useWordMaze());
    act(() => result.current.startGame('easy'));

    const word = result.current.targetWord;
    const names = Array.from(word).map(hebrewLetterName);
    expect(speakHebrew).toHaveBeenLastCalledWith(expect.stringContaining(names.join(', ')));

    // Step onto the first letter from an open neighbouring cell.
    const first = result.current.lettersRef.current[0]!;
    const grid = result.current.gridRef.current;
    const step = ([[-1, 0], [1, 0], [0, -1], [0, 1]] as const).find(([dr, dc]) => {
      const r = first.row - dr, c = first.col - dc;
      return r >= 0 && r < GRID_SIZE && c >= 0 && c < GRID_SIZE && grid[r]?.[c]
        && !result.current.lettersRef.current.some((l) => l.row === r && l.col === c);
    })!;
    result.current.playerRef.current = { row: first.row - step[0], col: first.col - step[1] };
    act(() => result.current.movePlayer(step[0], step[1]));

    expect(first.collected).toBe(true);
    expect(speakHebrew).toHaveBeenLastCalledWith(hebrewLetterName(first.letter), { interrupt: true });
  });
});
