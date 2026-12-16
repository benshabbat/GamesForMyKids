'use client';

import { createContext, useContext, type ReactNode } from 'react';
import GameLoadingScreen from '@/components/shared/screens/GameLoadingScreen';
import type { GameShellInfo } from '@/lib/utils/game/gameShellInfo';

const GameShellContext = createContext<GameShellInfo | null>(null);

/** Hands the game page's emoji, title and description down to its loading screen. */
export function GameShellProvider({ info, children }: { info: GameShellInfo | null; children: ReactNode }) {
  return <GameShellContext.Provider value={info}>{children}</GameShellContext.Provider>;
}

/**
 * The loading screen of the current game page, named after the game when the page
 * provided its info. Games render in the browser only, so this is what the server
 * HTML holds in their place; it is also the `loading` of each game's dynamic import.
 */
export function GameShellFallback() {
  const info = useContext(GameShellContext);
  return info ? <GameLoadingScreen {...info} /> : <GameLoadingScreen />;
}
