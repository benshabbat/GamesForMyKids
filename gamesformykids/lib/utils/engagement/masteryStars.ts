interface MasteryData {
  plays: number;
  accuracies: number[];
}

function key(gameId: string): string {
  return `gfk_stars_${gameId}`;
}

/** Counts a play, with its accuracy — null for a game without right and wrong answers. */
export function recordGameSession(gameId: string, accuracy: number | null): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(key(gameId));
    const data: MasteryData = raw ? (JSON.parse(raw) as MasteryData) : { plays: 0, accuracies: [] };
    data.plays++;
    if (accuracy !== null) data.accuracies = [...data.accuracies.slice(-9), accuracy];
    localStorage.setItem(key(gameId), JSON.stringify(data));
  } catch {}
}

/**
 * Returns 0–3 mastery stars based on play count + average accuracy. A game that has no accuracy
 * (arcade, drawing, tools) earns them by play count alone.
 */
export function getMasteryStars(gameId: string): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = localStorage.getItem(key(gameId));
    if (!raw) return 0;
    const data = JSON.parse(raw) as MasteryData;
    const avg =
      data.accuracies.length > 0
        ? data.accuracies.reduce((a, b) => a + b, 0) / data.accuracies.length
        : 100;
    if (data.plays >= 5 && avg >= 90) return 3;
    if (data.plays >= 3 && avg >= 70) return 2;
    if (data.plays >= 1) return 1;
    return 0;
  } catch {
    return 0;
  }
}
