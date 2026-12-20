import { type FishingWave } from './wordFishingData';
import { shuffle } from '@/lib/utils/game/cardUtils';

export const FISH_RADIUS = 48;
const MIN_SPEED = 0.045;
const MAX_SPEED = 0.10;

export type Fish = {
  id: number; x: number; y: number; vx: number; vy: number;
  label: string; emoji: string; isTarget: boolean;
  wobble: number; wobbleDir: number; color: string;
  /** Tapped and wrong: drawn greyed out and no longer tappable. */
  disabled: boolean;
};

const FISH_COLORS = ['#0ea5e9', '#8b5cf6', '#f97316', '#10b981', '#f43f5e'];
export const TOP_MARGIN = 60;
export const BOTTOM_MARGIN = 20;
const MIN_FISH_GAP = FISH_RADIUS * 2.3;
export const LABEL_FONT_PX = 20;

function randomPosition(W: number, H: number) {
  const minX = FISH_RADIUS; const maxX = Math.max(minX, W - FISH_RADIUS);
  const minY = FISH_RADIUS + TOP_MARGIN; const maxY = Math.max(minY, H - FISH_RADIUS - BOTTOM_MARGIN);
  return { x: minX + Math.random() * (maxX - minX), y: minY + Math.random() * (maxY - minY) };
}

/** Random positions that keep at least MIN_FISH_GAP between fish (best effort on small screens). */
function pickPositions(count: number, W: number, H: number) {
  const placed: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < count; i++) {
    let best = randomPosition(W, H);
    let bestGap = -1;
    for (let attempt = 0; attempt < 40; attempt++) {
      const c = randomPosition(W, H);
      const gap = placed.length === 0 ? Infinity : Math.min(...placed.map(p => Math.hypot(p.x - c.x, p.y - c.y)));
      if (gap > bestGap) { best = c; bestGap = gap; }
      if (gap >= MIN_FISH_GAP) break;
    }
    placed.push(best);
  }
  return placed;
}

export function spawnFish(wave: FishingWave, W: number, H: number): Fish[] {
  const items = shuffle([wave.target, ...wave.distractors]);
  const positions = pickPositions(items.length, W, H);
  return items.map((item, i) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = MIN_SPEED + Math.random() * (MAX_SPEED - MIN_SPEED);
    const pos = positions[i] ?? { x: W / 2, y: H / 2 };
    return {
      id: i,
      x: pos.x, y: pos.y,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      label: item.label, emoji: item.emoji,
      isTarget: item.label === wave.target.label,
      wobble: Math.random() * Math.PI * 2,
      wobbleDir: Math.random() > 0.5 ? 1 : -1,
      color: FISH_COLORS[i % FISH_COLORS.length] ?? '#0ea5e9',
      disabled: false,
    };
  });
}

/** Moves every fish one frame and bounces it off the playfield edges. */
export function stepFish(fishes: Fish[], dt: number, W: number, H: number) {
  for (const fish of fishes) {
    fish.x += fish.vx * dt; fish.y += fish.vy * dt;
    fish.wobble += fish.wobbleDir * 0.002 * dt;
    if (fish.x < FISH_RADIUS) { fish.x = FISH_RADIUS; fish.vx = Math.abs(fish.vx); }
    if (fish.x > W - FISH_RADIUS) { fish.x = W - FISH_RADIUS; fish.vx = -Math.abs(fish.vx); }
    if (fish.y < FISH_RADIUS + TOP_MARGIN) { fish.y = FISH_RADIUS + TOP_MARGIN; fish.vy = Math.abs(fish.vy); }
    if (fish.y > H - FISH_RADIUS - BOTTOM_MARGIN) { fish.y = H - FISH_RADIUS - BOTTOM_MARGIN; fish.vy = -Math.abs(fish.vy); }
  }
}

/** Topmost fish (drawn last) under the point wins; fish already tapped wrong are skipped. */
export function findFishAt(fishes: Fish[], px: number, py: number): Fish | null {
  for (let i = fishes.length - 1; i >= 0; i--) {
    const fish = fishes[i]!;
    if (fish.disabled) continue;
    const dx = px - fish.x; const dy = py - fish.y;
    if (Math.sqrt(dx * dx + dy * dy) < FISH_RADIUS + 10) return fish;
  }
  return null;
}

/** Rescales fish positions from an old canvas size to a new one, clamping them inside the playfield. */
export function rescaleFish(fishes: Fish[], oldW: number, oldH: number, newW: number, newH: number) {
  const kx = newW / oldW; const ky = newH / oldH;
  for (const fish of fishes) {
    fish.x = Math.min(Math.max(fish.x * kx, FISH_RADIUS), Math.max(FISH_RADIUS, newW - FISH_RADIUS));
    fish.y = Math.min(Math.max(fish.y * ky, FISH_RADIUS + TOP_MARGIN), Math.max(FISH_RADIUS + TOP_MARGIN, newH - FISH_RADIUS - BOTTOM_MARGIN));
  }
}
