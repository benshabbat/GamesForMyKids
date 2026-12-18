'use client';
import { useKeyboardControls } from './useKeyboardControls';

/**
 * Number keys 1…n pick the matching answer of a multiple-choice play screen
 * (pair with `KeyboardHint` to show the keys).
 */
export function useChoiceKeys<T>(choices: readonly T[], onPick: (choice: T) => void, enabled = true) {
  useKeyboardControls(
    Object.fromEntries(choices.map((choice, i) => [String(i + 1), () => onPick(choice)])),
    enabled,
  );
}
