/**
 * ===============================================
 * מפת Hooks למשחקים - אוטומציה מלאה
 * ===============================================
 */

import { useGenericGame } from "@/hooks/games/useGenericGame";
import { useGameTypeStore } from "@/lib/stores/gameTypeStore";
import { useMathGame } from "@/app/games/math/hooks/useMathGame";
import { useCountingGame } from "@/app/games/counting/useCountingGame";
import { useRecordedSoundGame } from "@/hooks/games/useRecordedSoundGame";
import { useGeographyCapitalsGame, useGeographyContinentsGame } from "@/hooks/games/useGeographyGames";
import { usePhonicsGame } from "@/hooks/games/usePhonicsGame";
import type { BaseGameItem, GameType } from "@/lib/types/core/base";

type AnyGameHookFn = () => {
  startGame?: () => void | Promise<void>;
  resetGame?: () => void;
  handleItemClick?: (item: BaseGameItem) => void | Promise<void>;
  speakItemName?: (name: string) => void | Promise<void>;
  hints?: unknown[];
  hasMoreHints?: boolean;
  showNextHint?: () => void;
  currentAccuracy?: number;
  lastMistakeItems?: BaseGameItem[];
  startMistakeReview?: () => void | Promise<void>;
};

// Reads items from the store at hook-call time — no static game data imported here.
const g = (type: GameType): AnyGameHookFn =>
  () => {
    const items = useGameTypeStore((s) => s.gameItems) as BaseGameItem[];
    return useGenericGame(items ?? [], type);
  };

// Card games whose question is a recording of the item (a bark, rain) instead of its name.
const recorded = (type: GameType): AnyGameHookFn => () => useRecordedSoundGame(type);

// Card games driven by AutoGamePage. AutoGameType below is derived from these keys.
const HOOKS = {
  animals:            g('animals'),
  colors:             g('colors'),
  fruits:             g('fruits'),
  vegetables:         g('vegetables'),
  clothing:           g('clothing'),
  letters:            g('letters'),
  phonics:            usePhonicsGame,
  shapes:             g('shapes'),
  'colored-shapes':   g('colored-shapes'),
  numbers:            g('numbers'),
  'smells-tastes':    g('smells-tastes'),
  weather:            g('weather'),
  transport:          g('transport'),
  vehicles:           g('vehicles'),
  tools:              g('tools'),
  space:              g('space'),
  house:              g('house'),
  instruments:        g('instruments'),
  professions:        g('professions'),
  emotions:           g('emotions'),
  sports:             g('sports'),
  kitchen:            g('kitchen'),
  'body-parts':       g('body-parts'),
  family:             g('family'),
  dinosaurs:          g('dinosaurs'),
  'world-food':       g('world-food'),
  recycling:          g('recycling'),
  medicine:           g('medicine'),
  'nature-sounds':    recorded('nature-sounds'),
  'seasons-holidays': g('seasons-holidays'),
  'shopping-money':   g('shopping-money'),
  'road-safety':      g('road-safety'),
  'ocean-life':       g('ocean-life'),
  'garden-plants':    g('garden-plants'),
  'magic-fairy-tales':g('magic-fairy-tales'),
  'circus-show':      g('circus-show'),
  'virtual-reality':  g('virtual-reality'),
  'new-professions':  g('new-professions'),
  'advanced-weather': g('advanced-weather'),
  'advanced-colors':  g('advanced-colors'),
  'jewish-holidays':  g('jewish-holidays'),
  'logic-games':      g('logic-games'),
  'sound-imitation':  recorded('sound-imitation'),
  'body-movements':   g('body-movements'),
  'touch-senses':     g('touch-senses'),
  'emotional-social': g('emotional-social'),
  'time-clock':       g('time-clock'),
  'climate-planet':   g('climate-planet'),
  birds:              g('birds'),
  'bugs-insects':     g('bugs-insects'),
  superheroes:        g('superheroes'),
  'art-craft':        g('art-craft'),
  camping:            g('camping'),
  'fairy-tale-chars': g('fairy-tale-chars'),
  flags:              g('flags'),
  'soccer-logos':     g('soccer-logos'),
  'car-brands':       g('car-brands'),
  'world-landmarks':  g('world-landmarks'),
  'solar-system':     g('solar-system'),
  'famous-paintings': g('famous-paintings'),
  'tech-logos':       g('tech-logos'),
  'dog-breeds':       g('dog-breeds'),
  'cat-breeds':       g('cat-breeds'),
  'nba-teams':        g('nba-teams'),
  'exotic-birds':     g('exotic-birds'),
  butterflies:            g('butterflies'),
  counting:               useCountingGame,
  'days-of-week':         g('days-of-week'),
  'months-of-year':       g('months-of-year'),
  ordinals:               g('ordinals'),
  'spatial-concepts':     g('spatial-concepts'),
  'number-words':         g('number-words'),
  math:                   useMathGame,
  'geography-flags':      g('geography-flags'),
  'geography-capitals':   useGeographyCapitalsGame,
  'geography-continents': useGeographyContinentsGame,
  'visual-opposites':     g('visual-opposites'),
  'english-cards':        g('english-cards'),
  'coins-match':          g('coins-match'),
  'personal-safety':      g('personal-safety'),
} satisfies Partial<Record<GameType, AnyGameHookFn>>;

/** Game types that run on AutoGamePage (card games with a hook) — the keys of GAME_HOOKS_MAP. */
export type AutoGameType = keyof typeof HOOKS;

export const GAME_HOOKS_MAP: Record<AutoGameType, AnyGameHookFn> = HOOKS;

