'use client';

import { useEffect } from 'react';
import { hydrateSoundMute, setSoundMuted, useSoundMuteStore } from '@/lib/audio/soundMute';
import { cancelSpeech } from '@/lib/utils/speech/speaker';

/**
 * The sound on/off toggle. Game pages show it in the top navigation while other
 * pages show the floating one; both read the one site-wide mute switch.
 * `mounted` stays false until the saved choice is read on the client.
 */
export function useSoundToggle() {
  const muted = useSoundMuteStore((s) => s.muted);
  const mounted = useSoundMuteStore((s) => s.hydrated);

  useEffect(() => {
    hydrateSoundMute();
  }, []);

  const toggle = () => {
    const newMuted = !useSoundMuteStore.getState().muted;
    setSoundMuted(newMuted);
    if (newMuted) cancelSpeech();
  };

  return { mounted, muted, toggle };
}
