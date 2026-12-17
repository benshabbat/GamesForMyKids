import type { GameType } from '@/lib/types/core/base';

export type GameOverrideStatus = 'visible' | 'hidden' | 'featured';
export type GameOverridesMap = Record<string, GameOverrideStatus>;

/**
 * Games taken off the site in code. They stay routable (HiddenGameGuard explains an old
 * link), and an admin "visible" override in game_overrides brings one back.
 */
export const RETIRED_GAME_IDS = [
  // Duplicates — the richer game with the same subject stays listed.
  'geography-capitals',   // = capitals (quiz with real distractors, feeds the geography achievement)
  'geography-continents', // = continents
  'geography-flags',      // = flags (30 photo flags)
  'visual-opposites',     // = opposites (also titled "ניגודים")
  'vehicles',             // all 6 cards are also in transport
  'seasons-holidays',     // its holidays are all in jewish-holidays
  'time-clock',           // = clock + days-of-week
  'magic-fairy-tales',    // = fairy-tale-chars
  // Concepts that don't work for ages 2–10 as "hear a word, tap the card".
  'virtual-reality',      // hologram, simulation, virtual meeting
  'new-professions',      // data scientist, social-media manager, infosec expert
  'logic-games',          // cards for "critical thinking", "analysis"
  'emotional-social',     // "butterflies in the stomach", "patient waiter"
  'touch-senses',         // touch through a screen
  'smells-tastes',        // 6 tastes, no smells
  // Commercial brand logos.
  'car-brands',
  'tech-logos',
  'nba-teams',
  'soccer-logos',
] as const satisfies readonly GameType[];

// Global site config (which games are hidden/featured), not per-user data —
// safe to hold as module-level state shared across requests.
// The cache starts as the code defaults, which are also the server snapshot in
// useGameOverrides, so hydration matches and lists only re-render once admin overrides arrive.
export const DEFAULT_GAME_OVERRIDES: GameOverridesMap = Object.freeze(
  Object.fromEntries(RETIRED_GAME_IDS.map((id) => [id, 'hidden' as const])),
);
let cache: GameOverridesMap = DEFAULT_GAME_OVERRIDES;
const listeners = new Set<() => void>();

/** Admin overrides win over the code defaults, so an admin can bring a retired game back. */
export function setGameOverridesCache(overrides: GameOverridesMap): void {
  cache = { ...DEFAULT_GAME_OVERRIDES, ...overrides };
  listeners.forEach((listener) => listener());
}

export function getGameOverridesCache(): GameOverridesMap {
  return cache;
}

export function subscribeGameOverrides(listener: () => void): () => void {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** Filters out hidden games and sorts featured games first. Order within each group is preserved. */
export function applyGameOverrides<T extends { id: string }>(games: T[], overrides: GameOverridesMap): T[] {
  const visible = games.filter((g) => overrides[g.id] !== 'hidden');
  const featured = visible.filter((g) => overrides[g.id] === 'featured');
  const rest = visible.filter((g) => overrides[g.id] !== 'featured');
  return [...featured, ...rest];
}

export function isGameHidden(gameId: string, overrides: GameOverridesMap = cache): boolean {
  return overrides[gameId] === 'hidden';
}
