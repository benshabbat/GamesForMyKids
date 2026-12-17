import { describe, it, expect } from 'vitest';
import { GAMES_REGISTRY } from '@/lib/registry/gamesRegistryData';
import { GAME_UI_CONFIGS } from '@/lib/constants/ui/gameConfigs';
import { FALLBACK_METADATA } from '@/lib/constants/ui/fallbackMetadata';
import { generateGameMetadata } from '@/lib/utils/game/gameMetadata';

const uiConfigIds = new Set(Object.keys(GAME_UI_CONFIGS));
const registryIds = new Set(GAMES_REGISTRY.map((g) => g.id));

describe('game page metadata coverage', () => {
  it('every registry game has Hebrew metadata (a UI config or a fallback entry)', () => {
    const missing = [...registryIds].filter((id) => !uiConfigIds.has(id) && !(id in FALLBACK_METADATA));
    expect(missing).toEqual([]);
  });

  it('fallback entries are only for games without a UI config (otherwise they are never read)', () => {
    const shadowed = Object.keys(FALLBACK_METADATA).filter((id) => uiConfigIds.has(id));
    expect(shadowed).toEqual([]);
  });

  it('fallback entries all belong to a real game', () => {
    const unknown = Object.keys(FALLBACK_METADATA).filter((id) => !registryIds.has(id));
    expect(unknown).toEqual([]);
  });

  it('a game without a UI config gets its fallback title', () => {
    expect(generateGameMetadata('dot-to-dot').title).toBe(FALLBACK_METADATA['dot-to-dot']?.title);
  });
});
