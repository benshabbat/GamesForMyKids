/**
 * Maps a pointer's client (CSS-pixel) position to the canvas's own pixel coordinates.
 * The canvas is stretched by CSS, so the offset is scaled by `canvas.width / rect.width`
 * (and the same for the height) — never compare raw `clientX` with game coordinates.
 */
export function pointerToCanvas(canvas: HTMLCanvasElement, clientX: number, clientY: number): { x: number; y: number } {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
}
