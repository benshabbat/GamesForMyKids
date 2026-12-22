'use client';

import GameResultCard from '@/components/game/shared/GameResultCard';
import { useChessStore } from '../store/useChessStore';
import { CHESS_BUTTON, CHESS_GRADIENT } from './ChessMenu';

export default function ChessGameOver() {
  const phase = useChessStore((s) => s.phase);
  const turn = useChessStore((s) => s.turn);
  const message = useChessStore((s) => s.message);
  const playerScore = useChessStore((s) => s.playerScore);
  const computerScore = useChessStore((s) => s.computerScore);
  const startGame = useChessStore((s) => s.startGame);
  // Stalemate is a draw for both sides. On checkmate `turn` is never passed on,
  // so it is still the side that delivered mate: white is the child.
  const isDraw = phase === 'stalemate';
  const playerWon = phase === 'checkmate' && turn === 'w';

  return (
    <GameResultCard
      emoji={playerWon ? '🏆' : isDraw ? '🤝' : '😢'}
      animateEmoji={playerWon}
      title={message}
      subtitle={playerWon ? 'כל הכבוד! ביצועים מצוינים!' : isDraw ? 'משחק מאוזן!' : 'נסה שוב, אתה יכול!'}
      gradientClass={CHESS_GRADIENT}
      buttonClass={CHESS_BUTTON}
      onRestart={startGame}
      restartLabel="🔄 שחק שוב"
      celebrate={playerWon}
      stats={[
        { value: playerScore, label: '♙ ניצחונות שלך', bgClass: 'bg-amber-50', textClass: 'text-amber-700', labelClass: 'text-gray-500' },
        { value: computerScore, label: '♟ ניצחונות המחשב', bgClass: 'bg-amber-50', textClass: 'text-amber-700', labelClass: 'text-gray-500' },
      ]}
    >
      {playerWon && <div className="text-2xl mb-3" aria-hidden>⭐⭐⭐</div>}
    </GameResultCard>
  );
}
