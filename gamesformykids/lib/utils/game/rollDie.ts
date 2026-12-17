export type DieValue = 1 | 2 | 3 | 4 | 5 | 6;

/** Rolls one six-sided die. `rng` is injectable for tests. */
export function rollDie(rng: () => number = Math.random): DieValue {
  return (Math.floor(rng() * 6) + 1) as DieValue;
}
