import { createGameMenuScreen } from '@/components/game/shared/createGameMenuScreen';
import { useMathRaceGame } from '../useMathRaceGame';
import { DIFFICULTY_TIME } from '../mathRaceStore';

export default createGameMenuScreen(
  {
    emoji: '🏎️',
    title: 'מרוץ מתמטיקה',
    description: 'פתור כמה שיותר תרגילים!',
    difficultyHint: (d) => `${DIFFICULTY_TIME[d]} שניות · רצף 3+ = 20 נקודות · הקושי עולה עם הניקוד`,
    gradientClass: 'from-blue-100 to-indigo-200',
    buttonClass: 'from-blue-500 to-indigo-600',
    startLabel: '🏎️ התחל!',
  },
  useMathRaceGame,
);
