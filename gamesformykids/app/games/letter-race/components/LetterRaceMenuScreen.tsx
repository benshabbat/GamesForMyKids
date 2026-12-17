import { createDifficultyMenuScreen } from '@/components/game/shared/createDifficultyMenuScreen';
import { useLetterRaceGame } from '../useLetterRaceGame';
import { DIFFICULTY_TIME } from '../letterRaceStore';

export default createDifficultyMenuScreen(
  {
    emoji: '🔤',
    title: 'מרוץ אותיות',
    description: 'ראה תמונה — בחר את האות הראשונה!',
    hintFn: (d) => `${DIFFICULTY_TIME[d]} שניות · רצף 3+ = 20 נקודות · תראה תמונה ובחר את האות`,
    gradientClass: 'from-violet-100 to-purple-200',
    buttonClass: 'from-violet-500 to-purple-600',
    startLabel: '🔤 התחל!',
  },
  useLetterRaceGame,
);
