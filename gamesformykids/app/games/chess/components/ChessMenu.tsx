'use client';

import MenuScreen from '@/components/game/shared/MenuScreen';
import { DifficultyPicker } from '@/components/game/shared/DifficultyPicker';
import { useChessStore } from '../store/useChessStore';
import ChessScoreCards from './ChessScoreCards';
import ChessPieceLegend from './ChessPieceLegend';

export const CHESS_GRADIENT = 'from-amber-50 to-orange-100';
export const CHESS_BUTTON = 'from-amber-600 to-orange-700';

export default function ChessMenu() {
  const playerScore = useChessStore((s) => s.playerScore);
  const computerScore = useChessStore((s) => s.computerScore);
  const startGame = useChessStore((s) => s.startGame);
  const hasHistory = playerScore > 0 || computerScore > 0;

  return (
    <MenuScreen
      emoji="♟"
      title="שחמט"
      description="שחמט קלאסי נגד המחשב"
      hint="אתה משחק לבן (♙) מהצד התחתון"
      gradientClass={CHESS_GRADIENT}
      titleColor="text-amber-800 dark:text-amber-300"
      buttonClass={CHESS_BUTTON}
      onStart={startGame}
      startLabel={`🎮 ${hasHistory ? 'משחק חדש' : 'התחל משחק'}`}
    >
      {hasHistory && <ChessScoreCards />}
      <DifficultyPicker />
      <ChessPieceLegend />
    </MenuScreen>
  );
}
