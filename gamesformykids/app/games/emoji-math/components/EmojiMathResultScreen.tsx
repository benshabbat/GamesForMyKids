import { createScoreBestResultScreen } from '@/components/game/shared/createScoreBestResultScreen';
import { useEmojiMathGame } from '../useEmojiMathGame';

export default createScoreBestResultScreen(
  {
    emoji: '🤓',
    title: 'כל הכבוד על המאמץ!',
    gradientClass: 'from-yellow-100 to-orange-200',
    buttonClass: 'from-amber-600 to-orange-600',
    scoreBgClass: 'bg-orange-50',
    scoreTextClass: 'text-orange-600',
    scoreLabelClass: 'text-orange-700',
    restartLabel: '🔄 שוב!',
    shareTextFn: (score) => `🤓 קיבלתי ${score} נקודות במשחק מתמטיקה עם אמוג'י!`,
  },
  useEmojiMathGame,
);
