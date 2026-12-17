import type { GameRegistration } from "@/lib/types/games/base";

export type GameIconSource = Pick<GameRegistration, "emoji" | "icon">;

interface GameIconProps {
  game: GameIconSource;
  /** Font-size classes for the emoji (the primary, game-specific icon). */
  emojiClassName?: string;
  /** Size/color classes for the lucide fallback, used only when a game has no emoji. */
  iconClassName?: string;
}

/**
 * The one place that decides how a game's icon is drawn.
 * The registry emoji is curated per game, while the lucide `icon` is a generic
 * fallback (Star, Brain, Gamepad2...) shared by many games — so the emoji wins.
 */
export default function GameIcon({ game, emojiClassName = "", iconClassName = "" }: GameIconProps) {
  if (game.emoji) {
    return (
      <span aria-hidden="true" className={`leading-none ${emojiClassName}`}>
        {game.emoji}
      </span>
    );
  }
  const Icon = game.icon;
  return <Icon className={iconClassName} />;
}
