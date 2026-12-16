'use client';
import { useEffect, type RefObject } from 'react';

/**
 * "/" focuses `inputRef` from anywhere on the page, unless the user is already
 * typing in a text field (input/textarea/contenteditable).
 *
 * Listens on keyup (not keydown): moving focus while the key's own
 * keydown->text-insertion is still pending can leak the "/" character into the
 * newly-focused input in some browsers. By keyup that insertion (or its
 * prevention) against the original target is already fully resolved, so it's
 * safe to move focus.
 */
export function useSlashFocusShortcut(inputRef: RefObject<HTMLInputElement | null>) {
  useEffect(() => {
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key !== '/') return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const isEditable =
        tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable;
      if (isEditable) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keyup', handleKeyUp);
    return () => window.removeEventListener('keyup', handleKeyUp);
  }, [inputRef]);
}
