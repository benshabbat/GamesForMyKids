// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { recordPlay } from '@/lib/utils/engagement/recordPlay';
import { claimCategoryTrophy } from '@/lib/utils/engagement/categoryTrophies';
import { getMasteryStars } from '@/lib/utils/engagement/masteryStars';
import { useProgressTrackingStore } from '@/lib/stores/progressTrackingStore';
import { GAME_CATEGORIES } from '@/lib/constants/gameCategories';
import type { GameType } from '@/lib/types/core/base';
import { GamesRegistry } from '@/lib/registry/gamesRegistry';

const sessions = () => useProgressTrackingStore.getState().allSessions;
const available = new Set(GamesRegistry.getAllGameRegistrations().filter((g) => g.available).map((g) => String(g.id)));

beforeEach(() => {
  localStorage.clear();
  useProgressTrackingStore.setState({ allSessions: [] });
});

describe('recordPlay', () => {
  it('keeps the answers of a game of questions', () => {
    recordPlay({ gameType: 'trivia', score: 70, correctAnswers: 7, totalAnswers: 10, durationSeconds: 60 });
    expect(sessions()).toHaveLength(1);
    expect(sessions()[0]).toMatchObject({ gameType: 'trivia', score: 70, accuracy: 70, totalAnswers: 10, duration: 60, completed: true });
  });

  it('a game without answers earns stars by playing, not by accuracy', () => {
    recordPlay({ gameType: 'coloring', durationSeconds: 60 });
    expect(getMasteryStars('coloring')).toBe(1);
    for (let i = 0; i < 4; i++) recordPlay({ gameType: 'coloring', durationSeconds: 60 });
    expect(getMasteryStars('coloring')).toBe(3);
  });

  it('accuracy still decides the stars of a game of questions', () => {
    for (let i = 0; i < 6; i++) recordPlay({ gameType: 'trivia', correctAnswers: 5, totalAnswers: 10, durationSeconds: 60 });
    expect(getMasteryStars('trivia')).toBe(1);
  });

  it('a full history never drops the only play of another game', () => {
    recordPlay({ gameType: 'chess', durationSeconds: 60 });
    for (let i = 0; i < 250; i++) recordPlay({ gameType: 'animals', durationSeconds: 60 });
    expect(sessions()).toHaveLength(200);
    expect(sessions().some((s) => s.gameType === 'chess')).toBe(true);
  });
});

describe('category trophy', () => {
  const ids = GAME_CATEGORIES['math']!.gameIds.filter((id) => available.has(id)) as GameType[];

  it('is given once, when the last available game of the category is played', () => {
    for (const id of ids.slice(1)) recordPlay({ gameType: id, durationSeconds: 60 });
    expect(claimCategoryTrophy(sessions())).toBeNull();

    recordPlay({ gameType: ids[0]!, durationSeconds: 60 });
    expect(claimCategoryTrophy(sessions())).toEqual({ title: GAME_CATEGORIES['math']!.title });
    expect(claimCategoryTrophy(sessions())).toBeNull();
  });
});
