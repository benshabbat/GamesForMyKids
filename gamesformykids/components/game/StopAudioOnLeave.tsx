'use client';

import { useEffect } from 'react';
import { cancelSpeech } from '@/lib/utils/speech/speaker';
import { stopSoundFile } from '@/lib/utils/audio/playSoundFile';

/**
 * Leaving a game — browser back, the site header, "next game" — must not leave it talking.
 * Many games stop their own speech when they unmount, but not all, and a story or joke being
 * read went on over the next page. This stops speech and recorded sounds once, for every game.
 */
export default function StopAudioOnLeave({ gameType }: { gameType: string }) {
  useEffect(() => () => {
    cancelSpeech();
    stopSoundFile();
  }, [gameType]);
  return null;
}
