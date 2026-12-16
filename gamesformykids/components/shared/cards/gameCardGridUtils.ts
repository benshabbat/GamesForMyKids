import type { ComponentTypes } from '@/lib/types';

type GameItemType = ComponentTypes.GameItemType;

/** Stable identity for a grid item: its `name`, else its `compareKey` value. */
export function getItemKey<T extends GameItemType>(item: T, compareKey: keyof T): string {
  if ('name' in item) return String(item.name);
  if (compareKey in item) return String(item[compareKey]);
  return String(item);
}

/** Whether `item` is the current challenge, compared by `compareKey` when both have it. */
export function isSameItem<T extends GameItemType>(item: T, challenge: T | null | undefined, compareKey: keyof T): boolean {
  if (challenge == null) return false;
  if (compareKey in item && compareKey in challenge) return item[compareKey] === challenge[compareKey];
  return item === challenge;
}
