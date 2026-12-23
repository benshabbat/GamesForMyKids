import UniversalGameNavigation from '@/components/game/universal/navigation/UniversalGameNavigation';
import ScreenTimeOverlay from '@/components/game/shared/ScreenTimeOverlay';
import ChampionshipOverlay from '@/components/game/shared/ChampionshipOverlay';
import MascotCharacter from '@/components/game/shared/MascotCharacter';
import GameAchievementSync from '@/components/game/shared/GameAchievementSync';
import CategoryTrophySync from '@/components/game/shared/CategoryTrophySync';
import { ReactNode } from 'react';

interface GamesLayoutProps {
  children: ReactNode;
}

/**
 * Layout למשחקים עם ניווט אוניברסלי.
 * Server Component — UniversalGameNavigation מביא "use client" בעצמו.
 */
export default function GamesLayout({ children }: GamesLayoutProps) {
  return (
    <div className="relative">
      {/* Universal Game Navigation — fixed, floats above content */}
      <UniversalGameNavigation />

      {/* No swipe-to-switch gesture: a horizontal drag inside a game (sorting,
          drawing, steering) kept sending children to another game. The arrow
          buttons in UniversalGameNavigation are the only way to switch. */}

      {/* Screen time overlay — only renders when limit is set and reached */}
      <ScreenTimeOverlay />

      {/* Championship mode bottom bar — only renders when a championship is active */}
      <ChampionshipOverlay />

      {/* Mascot owl — reacts to correct/wrong answers via gameSessionStore */}
      <MascotCharacter />

      {/* Achievement detection — awards badges when sessions are recorded */}
      <GameAchievementSync />

      {/* Trophy for playing every game of a category */}
      <CategoryTrophySync />

      {/* Game Content — pt reserves space below the fixed nav bar (~56px = top-4 + button height) */}
      <div className="pt-16 md:pt-20">
        {children}
      </div>
    </div>
  );
}
