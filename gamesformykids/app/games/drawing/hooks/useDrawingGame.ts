'use client';
/**
 * ===============================================
 * Drawing Game Hook - Hook לניהול משחק הציור
 * ===============================================
 *
 * Free drawing has no time limit, so there is no countdown here — only the
 * device detection that sizes the canvas for touch screens.
 */

import { useEffect } from 'react';
import { useDrawingStore } from '../store/drawingStore';

// Installs the resize listener — call it from DrawingGameClient only.
// Other components read isMobileDevice from the store instead of running their own listener.
export const useDrawingGame = () => {
  const setIsMobileDevice = useDrawingStore((s) => s.setIsMobileDevice);

  // זיהוי מכשיר נייד
  useEffect(() => {
    const checkMobile = () => {
      setIsMobileDevice(window.innerWidth <= 768 || 'ontouchstart' in window);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, [setIsMobileDevice]);
};
