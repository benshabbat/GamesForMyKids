import { describe, it, expect } from 'vitest';
import { getItemKey, isSameItem } from '@/components/shared/cards/gameCardGridUtils';
import type { ComponentTypes } from '@/lib/types';

type Item = ComponentTypes.GameItemType;

const dog = { name: 'dog', hebrew: 'כלב', english: 'Dog', emoji: '🐶', color: '' } as unknown as Item;
const dogCopy = { ...dog } as Item;
const cat = { name: 'cat', hebrew: 'חתול', english: 'Cat', emoji: '🐱', color: '' } as unknown as Item;

describe('gameCardGridUtils', () => {
  it('keys an item by its name', () => {
    expect(getItemKey(dog, 'name')).toBe('dog');
  });

  it('matches the challenge by compareKey, not by object identity', () => {
    expect(isSameItem(dogCopy, dog, 'name')).toBe(true);
    expect(isSameItem(cat, dog, 'name')).toBe(false);
  });

  it('never matches when there is no challenge', () => {
    expect(isSameItem(dog, null, 'name')).toBe(false);
    expect(isSameItem(dog, undefined, 'name')).toBe(false);
  });
});
