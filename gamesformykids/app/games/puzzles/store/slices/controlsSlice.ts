import type { StateCreator } from 'zustand';

import type { PuzzleStore } from '../puzzleStore';

export interface ControlsSlice {
  toggleHints: () => void;
  toggleDebug: () => void;
  toggleHelp: () => void;
  changeDifficulty: (newDifficulty: number) => void;
}

export const createControlsSlice: StateCreator<PuzzleStore, [], [], ControlsSlice> = (set, get) => ({
  toggleHints: () => {
    const { showHints, speak } = get();
    set({ showHints: !showHints });
    speak(!showHints ? 'רְמָזִים מוּצָגִים' : 'רְמָזִים הוּסְתְּרוּ');
  },

  toggleDebug: () => {
    const { showDebug, speak } = get();
    set({ showDebug: !showDebug });
    speak(!showDebug ? 'מַצַּב דִּיבּוּג פּוֹעֵל' : 'מַצַּב דִּיבּוּג כָּבוּי');
  },

  toggleHelp: () => set(s => ({ showHelp: !s.showHelp })),

  changeDifficulty: (newDifficulty) => {
    const { speak, image, initializeGame } = get();
    const name = newDifficulty === 4 ? 'קַל' : newDifficulty === 9 ? 'בֵּינוֹנִי' : newDifficulty === 16 ? 'קָשֶׁה' : 'מֻמְחֶה';
    // One announcement: a second speak() right after the first would be dropped.
    speak(`רָמָה חֲדָשָׁה נִבְחֲרָה: ${name} עִם ${newDifficulty} חֲלָקִים${image ? '. הַמִּשְׂחָק הִתְחִיל מֵחָדָשׁ' : ''}`);
    set({ difficulty: newDifficulty });
    if (image) {
      initializeGame(image, newDifficulty);
    }
  },
});
