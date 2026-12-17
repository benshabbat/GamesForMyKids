import { describe, it, expect } from 'vitest';
import { LOCATIONS } from '@/app/games/israel-map/data/locations';
import { ISRAEL_PATH } from '@/app/games/israel-map/components/IsraelSVG';

/** Turns the (absolute M/L/C/Z) outline into a polygon, sampling the curves. */
function outlinePolygon(path: string): [number, number][] {
  const tokens = path.match(/[MLCZ]|-?\d+(?:\.\d+)?/g) ?? [];
  const pts: [number, number][] = [];
  let i = 0;
  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (cmd === 'M' || cmd === 'L') pts.push([num(), num()]);
    else if (cmd === 'C') {
      const [x0, y0] = pts[pts.length - 1]!;
      const x1 = num(), y1 = num(), x2 = num(), y2 = num(), x3 = num(), y3 = num();
      for (let s = 1; s <= 20; s++) {
        const t = s / 20, u = 1 - t;
        pts.push([
          u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
          u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
        ]);
      }
    }
  }
  return pts;
}

function inside([x, y]: [number, number], poly: [number, number][]): boolean {
  let hit = false;
  for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
    const [xa, ya] = poly[a]!;
    const [xb, yb] = poly[b]!;
    if ((ya > y) !== (yb > y) && x < ((xb - xa) * (y - ya)) / (yb - ya) + xa) hit = !hit;
  }
  return hit;
}

describe('israel-map: places sit on the map', () => {
  const poly = outlinePolygon(ISRAEL_PATH);
  const seas = new Set(['mediterranean', 'red-sea']);

  it.each(LOCATIONS.filter((l) => !seas.has(l.id)).map((l) => [l.id, l] as const))(
    '%s is inside the land outline',
    (_id, loc) => {
      expect(inside([loc.x, loc.y], poly)).toBe(true);
    },
  );

  it('the Mediterranean marker is in the sea, west of the coast', () => {
    const med = LOCATIONS.find((l) => l.id === 'mediterranean')!;
    expect(inside([med.x, med.y], poly)).toBe(false);
  });
});
