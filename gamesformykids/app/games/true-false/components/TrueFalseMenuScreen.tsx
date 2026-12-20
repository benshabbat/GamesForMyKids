import { createGameMenuScreen } from '@/components/game/shared/createGameMenuScreen';
import { DEFAULT_DIFFICULTY_LIVES } from '@/lib/stores/utils/sliceUtils';
import { useTrueFalseGame } from '../useTrueFalseGame';
import { DIFFICULTY_TIME_TF } from '../trueFalseStore';

export default createGameMenuScreen(
  {
    emoji: '🤔',
    title: 'נכון או לא נכון?',
    description: 'קרא את המשפט ולחץ ✅ או ❌',
    difficultyHint: (d) => `${DEFAULT_DIFFICULTY_LIVES[d]} חיים · ${DIFFICULTY_TIME_TF[d]} שניות לכל שאלה`,
    gradientClass: 'from-teal-100 to-cyan-200',
    buttonClass: 'from-teal-600 to-cyan-700',
    startLabel: '✅ התחל!',
  },
  useTrueFalseGame,
);
