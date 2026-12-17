import { createDifficultyMenuScreen } from '@/components/game/shared/createDifficultyMenuScreen';
import { DEFAULT_DIFFICULTY_LIVES } from '@/lib/stores/utils/sliceUtils';
import { useEmojiMathGame } from '../useEmojiMathGame';
import { DIFFICULTY_TIME_EM } from '../emojiMathStore';

export default createDifficultyMenuScreen(
  {
    emoji: '🧮',
    title: "מתמטיקה עם אמוג'י",
    description: "ספור את האמוג'י ופתור את התרגיל!",
    hintFn: (d) => `${DEFAULT_DIFFICULTY_LIVES[d]} חיים · ${DIFFICULTY_TIME_EM[d]} שניות · רצף מנצח = +20 נקודות`,
    gradientClass: 'from-yellow-100 to-orange-200',
    buttonClass: 'from-yellow-400 to-orange-500',
    startLabel: '🧮 התחל!',
  },
  useEmojiMathGame,
);
