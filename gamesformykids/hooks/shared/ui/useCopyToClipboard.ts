'use client';
import { useState } from 'react';
import { useTimeout } from '@/hooks/shared/useTimeout';

/**
 * Copies text to the clipboard and turns `copied` on for `resetMs`, for a
 * "Copied!" badge. `copy` resolves to false when the clipboard is unavailable
 * or the browser refuses.
 */
export function useCopyToClipboard(resetMs = 2000) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useTimeout();

  const copy = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return false;
    }
    setCopied(true);
    resetTimer.set(() => setCopied(false), resetMs);
    return true;
  };

  return { copied, copy };
}
