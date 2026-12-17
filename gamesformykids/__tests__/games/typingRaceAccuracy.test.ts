import { describe, it, expect } from 'vitest';
import { typingAccuracy } from '@/app/games/typing-race/useTypingRaceGame';

describe('typing-race accuracy', () => {
  it('is 100% with no mistakes', () => {
    expect(typingAccuracy(['שמש', 'ים'], 0)).toBe(100);
  });
  it('counts every wrong key press against the letters typed', () => {
    // 5 letters, 5 wrong presses → 50%
    expect(typingAccuracy(['שמש', 'ים'], 5)).toBe(50);
  });
  it('is 0 before any word is chosen', () => {
    expect(typingAccuracy([], 0)).toBe(0);
  });
});
