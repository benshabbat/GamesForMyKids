'use client';
import { useGameRating } from '@/hooks/shared/social/useGameRating';

interface Props {
  gameType: string | null;
  /** Dark-mode colours; off when the card behind it stays white. */
  darkAware?: boolean;
}

/** 👍/👎 "how was the game?" prompt; one rating per game per day. */
export default function GameRatingPrompt({ gameType, darkAware = true }: Props) {
  const { rating, rate } = useGameRating(gameType);
  const muted = darkAware ? 'text-sm text-gray-400 dark:text-gray-500' : 'text-sm text-gray-400';

  return (
    <div className={darkAware ? 'mt-4 pt-3 border-t border-gray-100 dark:border-gray-700' : 'mt-4 pt-3 border-t border-gray-100'}>
      {rating ? (
        <p className={muted}>
          {rating === 'up' ? '😊 תודה על המשוב!' : '🙏 תודה! נמשיך להשתפר'}
        </p>
      ) : (
        <div className="flex items-center justify-center gap-3">
          <span className={muted}>איך היה המשחק?</span>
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
