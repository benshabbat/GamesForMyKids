'use client';

import { useLetterGuideOverlay } from './useLetterGuideOverlay';
import { useWritingCanvasContext } from './WritingCanvasContext';

// Its CSS size is set in px by useLetterGuideOverlay to the drawing canvas's logical size.
const OVERLAY_BASE_STYLE = {
  borderRadius: '0.5rem',
} as const;

const GUIDE_OPACITY = 0.3;

export default function LetterGuideOverlay() {
  const { guideLetter, drawingState } = useWritingCanvasContext();
  const { canvasWidth: width, canvasHeight: height } = drawingState;

  const { canvasRef, isAnimating } = useLetterGuideOverlay({
    letter: guideLetter ?? '',
    width,
    height,
    opacity: GUIDE_OPACITY,
  });

  return (
    <canvas
      aria-hidden={true}
      ref={canvasRef}
      width={width}
      height={height}
      // Sits exactly over the drawing canvas, which is centred inside the p-2 frame.
      className={`absolute top-2 left-1/2 -translate-x-1/2 pointer-events-none transition duration-1000 ${
        isAnimating ? 'scale-105 opacity-90' : 'scale-100'
      }`}
      style={{ ...OVERLAY_BASE_STYLE, filter: isAnimating ? 'brightness(1.1)' : 'brightness(1)' }}
    />
  );
}
