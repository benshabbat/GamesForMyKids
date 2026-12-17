const DEG = Math.PI / 180;

interface PaddleBounceOptions {
  /** Steepest allowed deflection from vertical, in degrees. */
  maxAngleDeg?: number;
  /** Minimum horizontal speed so a dead-centre hit does not become a vertical loop. */
  minVX?: number;
}

/**
 * Ball velocity after a paddle hit, with a constant speed (so repeated edge hits
 * cannot make the ball faster and faster).
 *
 * @param rel       hit position across the paddle, -0.5 (left edge) .. 0.5 (right edge)
 * @param speed     target speed in px per tick
 * @param direction -1 = ball leaves upward (player paddle at the bottom), 1 = downward
 */
export function paddleBounceVelocity(
  rel: number,
  speed: number,
  direction: 1 | -1,
  { maxAngleDeg = 60, minVX = 0.8 }: PaddleBounceOptions = {},
): { vx: number; vy: number } {
  const norm = Math.max(-1, Math.min(1, rel * 2));
  let vx = Math.sin(norm * maxAngleDeg * DEG) * speed;
  const floor = Math.min(minVX, speed * 0.5);
  if (Math.abs(vx) < floor) vx = (norm < 0 ? -1 : 1) * floor;
  return { vx, vy: direction * Math.sqrt(speed * speed - vx * vx) };
}
