import { GRID_ROWS, R, DIA } from './bubbleShooterConstants';
import type { FlyBubble } from './bubbleShooterConstants';
import { bx, by, colsInRow } from './bubbleShooterGrid';

/** Aim angle (radians) from the shooter at (W/2, shooterY) to a point, clamped so it always shoots upward. */
export function aimAngle(px: number, py: number, W: number, shooterY: number): number {
  let angle = Math.atan2(py - shooterY, px - W / 2);
  if (angle > -0.15) angle = -0.15;
  if (angle < -Math.PI + 0.15) angle = -Math.PI + 0.15;
  return angle;
}

/**
 * Advances the flying bubble one frame: moves it, bounces off the side walls, and reports whether it
 * has landed (hit the ceiling or touched a grid bubble) and must now be placed on the grid.
 */
export function stepFlyBubble(fly: FlyBubble, dt: number, W: number, grid: (string | null)[][]): boolean {
  fly.x += fly.vx * dt;
  fly.y += fly.vy * dt;
  if (fly.x - R < 0) { fly.x = R; fly.vx = Math.abs(fly.vx); }
  if (fly.x + R > W) { fly.x = W - R; fly.vx = -Math.abs(fly.vx); }
  if (fly.y - R <= 0) { fly.y = R; return true; }
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < colsInRow(row); col++) {
      if (!grid[row]?.[col]) continue;
      const dx = fly.x - bx(col, row, W);
      const dy = fly.y - by(row);
      if (Math.hypot(dx, dy) < DIA - 4) return true;
    }
  }
  return false;
}
