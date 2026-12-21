import { describe, it, expect } from 'vitest';
import { hebrewLetterFromKey } from '@/app/games/typing-race/hebrewKeyMap';
import { HEBREW_KEYBOARD_ROWS } from '@/app/games/typing-race/components/HebrewKeyboard';

describe('hebrewLetterFromKey', () => {
  it('takes the letter as typed when the keyboard is on the Hebrew layout', () => {
    expect(hebrewLetterFromKey({ key: 'ש', code: 'KeyA' })).toBe('ש');
  });

  it('maps the physical key when the keyboard is still on the English layout', () => {
    expect(hebrewLetterFromKey({ key: 'e', code: 'KeyE' })).toBe('ק');
    expect(hebrewLetterFromKey({ key: ';', code: 'Semicolon' })).toBe('ף');
    expect(hebrewLetterFromKey({ key: '.', code: 'Period' })).toBe('ץ');
  });

  it('ignores keys that are not letters', () => {
    expect(hebrewLetterFromKey({ key: 'Enter', code: 'Enter' })).toBeNull();
    expect(hebrewLetterFromKey({ key: ' ', code: 'Space' })).toBeNull();
    expect(hebrewLetterFromKey({ key: 'q', code: 'KeyQ' })).toBeNull();
  });

  it('reaches every letter on the on-screen keyboard from its physical key', () => {
    const codes = [
      'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP',
      'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon',
      'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period',
    ];
    const reached = codes.map(code => hebrewLetterFromKey({ key: '', code }));
    expect(reached).toEqual(HEBREW_KEYBOARD_ROWS.flat());
  });
});
