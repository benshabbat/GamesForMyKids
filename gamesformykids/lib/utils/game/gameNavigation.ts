import { GamesRegistry, GameRegistration } from '@/lib/registry/gamesRegistry';

export type NavigationGame = Pick<GameRegistration, 'href' | 'title' | 'emoji' | 'icon'>;

const toNavigationGame = ({ href, title, emoji, icon }: GameRegistration): NavigationGame =>
  ({ href, title, emoji, icon });

export function getGameNavigation(currentGameId: string): {
  previous?: NavigationGame;
  next?: NavigationGame;
} {
  const allGames = GamesRegistry.getAllGameRegistrations().filter(game => game.available);
  const currentIndex = allGames.findIndex((game: GameRegistration) => game.id === currentGameId);
  
  if (currentIndex === -1) {
    return {};
  }

  const previous = currentIndex > 0 ? allGames[currentIndex - 1] : undefined;
  const next = currentIndex < allGames.length - 1 ? allGames[currentIndex + 1] : undefined;

  return {
    ...(previous ? { previous: toNavigationGame(previous) } : {}),
    ...(next ? { next: toNavigationGame(next) } : {}),
  };
}
