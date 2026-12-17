export const GRAVITY = 0.00055;
export const POWER = 0.006;
export const MAX_DRAG = 90;
/** Max box width; the real width is scaled down on narrow canvases (see boxLayout). */
export const BOX_W = 110;
const MIN_BOX_W = 76;
export const BOX_H = 50;
export const BALL_R = 22;
export const SLING_X_FRAC = 0.22;
export const SLING_Y_FRAC = 0.55;

export type Phase = 'menu' | 'aiming' | 'flying' | 'feedback' | 'result';
export type Box = { x: number; y: number; w: number; word: string; isCorrect: boolean; popped: boolean };
export type Ball = { x: number; y: number; vx: number; vy: number };
export type DragState = { active: boolean; dx: number; dy: number };

/** Box width and left edge for a canvas of width W: boxes stay inside the canvas on phones. */
export function boxLayout(W: number) {
  const w = Math.max(MIN_BOX_W, Math.min(BOX_W, W * 0.28));
  const x = Math.max(W * 0.45, W - w - W * 0.04);
  return { w, x };
}
