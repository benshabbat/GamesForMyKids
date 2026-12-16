'use client';
import { useEffect } from 'react';
import { speakHebrew } from '@/lib/utils/speech/speaker';

/**
 * For stores that queue speech as state: speaks `text` whenever it is set,
 * then calls `clear` so the same line is not spoken again on the next render.
 * Lets store actions decide *what* to say while the side effect stays in React.
 */
export function useSpeakQueuedText(text: string | null, clear: () => void) {
  useEffect(() => {
    if (!text) return;
    void speakHebrew(text);
    clear();
  }, [text, clear]);
}
