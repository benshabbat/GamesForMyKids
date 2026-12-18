import GameCard from "./GameCard";
import type { GameRegistration } from "@/lib/registry/gamesRegistry";

/** Game cards (staggered entry animation) followed by invisible fillers that complete the grid's last row. */
export default function GameCardsWithFillers({ games, fillerCount }: { games: GameRegistration[]; fillerCount: number }) {
  return (
    <>
      {games.map((game, index) => (
        <GameCard key={game.id} game={game} animationDelay={Math.min(index * 50, 600)} />
      ))}
      {Array.from({ length: fillerCount }).map((_, i) => (
        <div key={`filler-${i}`} aria-hidden="true" className="invisible" />
      ))}
    </>
  );
}
