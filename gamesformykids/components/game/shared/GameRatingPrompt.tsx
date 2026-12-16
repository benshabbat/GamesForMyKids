'use client';
import { useGameRating } from '@/hooks/shared/social/useGameRating';

/** 👍/👎 "how was the game?" prompt; one rating per game per day. */
export default function GameRatingPrompt({ gameType }: { gameType: string }) {
  const { rating, rate } = useGameRating(gameType);

  return (
    <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
      {rating ? (
        <p className="text-sm text-gray-400 dark:text-gray-500">
          {rating === 'up' ? '😊 תודה על המשוב!' : '🙏 תודה! נמשיך להשתפר'}
        </p>
      ) : (
        <div className="flex items-center justify-center gap-3">
          <span className="text-sm text-gray-400 dark:text-gray-500">איך היה המשחק?</span>
          <button
            onClick={() => rate('up')}
            className="text-2xl hover:scale-125 transition-transform"
            aria-label="אהבתי"
          >
            👍
          </button>
          <button
            onClick={() => rate('down')}
            className="text-2xl hover:scale-125 transition-transform"
            aria-label="לא אהבתי"
          >
            👎
          </button>
        </div>
      )}
    </div>
  );
}
