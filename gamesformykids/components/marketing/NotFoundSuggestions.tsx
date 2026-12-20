'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { GamesRegistry } from '@/lib/registry/gamesRegistry';
import { shuffle } from '@/lib/utils';

const SUGGESTION_COUNT = 3;

// The pick is random, so it can only happen in the browser: picking during the server
// render too gave the server and the client different games and broke hydration on every
// 404. The server (and the hydration pass) render empty placeholder tiles instead.
let clientPick: ReturnType<typeof GamesRegistry.getAllGameRegistrations> | null = null;
const subscribe = () => () => {};
const getClientPick = () =>
  (clientPick ??= shuffle(GamesRegistry.getAllGameRegistrations().filter(g => g.available)).slice(0, SUGGESTION_COUNT));
const getServerPick = () => null;

export default function NotFoundSuggestions() {
  const games = useSyncExternalStore(subscribe, getClientPick, getServerPick);

  if (games?.length === 0) return null;

  return (
    <div className="mt-8">
      <p className="text-purple-700 font-bold text-lg mb-4">🎮 בינתיים — שחקו!</p>
      <div className="grid grid-cols-3 gap-3">
        {!games && Array.from({ length: SUGGESTION_COUNT }, (_, i) => (
          <div key={i} aria-hidden="true" className="h-28 rounded-2xl bg-white/60 shadow-lg ring-1 ring-black/5" />
        ))}
        {games?.map(game => (
          <Link
            key={game.id}
            href={game.href}
            className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-white text-gray-800 font-bold text-sm text-center shadow-lg ring-1 ring-black/5
              hover:scale-105 transition-transform duration-200"
          >
            {/* The game's colour stays on the icon; the title is dark on white so it's readable. */}
            <span className={`flex h-14 w-14 items-center justify-center rounded-full text-3xl ${game.color}`} aria-hidden="true">{game.emoji}</span>
            <span className="leading-tight">{game.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
