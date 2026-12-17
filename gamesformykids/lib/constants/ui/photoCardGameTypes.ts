import type { GameType } from '@/lib/types/core/base';

/**
 * Card games whose cards always show a real photo or logo (createPhotoCard in
 * GameCardMap); their emoji is only a fallback for a broken image, so several
 * items may share one (every dog breed is 🐕).
 *
 * Kept as a plain list so hooks can check it without pulling in the photo URL maps.
 * animals and fruits are not here: they show emoji cards unless the player turns
 * on real photos, and their emojis are all different anyway.
 */
export const PHOTO_CARD_GAME_TYPES: ReadonlySet<GameType> = new Set<GameType>([
  'dinosaurs',
  'soccer-logos',
  'car-brands',
  'world-landmarks',
  'solar-system',
  'famous-paintings',
  'tech-logos',
  'dog-breeds',
  'cat-breeds',
  'nba-teams',
  'exotic-birds',
  'butterflies',
]);

export function isPhotoCardGame(gameType: GameType): boolean {
  return PHOTO_CARD_GAME_TYPES.has(gameType);
}
