import { useCallback, useEffect, useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useBubblesStore, type BubbleData } from '../bubblesStore';
import { getRandomItem } from '@/lib/utils';
import { playTone } from '@/lib/utils/audio/playTone';
import { isPageHidden } from '@/lib/utils/game/pageHidden';

const BUBBLE_TYPES = [
  { color: '#FF6B6B', frequency: 261.63 },
  { color: '#4ECDC4', frequency: 293.66 },
  { color: '#45B7D1', frequency: 329.63 },
  { color: '#96CEB4', frequency: 349.23 },
  { color: '#FECA57', frequency: 392.00 },
  { color: '#FF9FF3', frequency: 440.00 },
  { color: '#54A0FF', frequency: 493.88 },
  { color: '#5F27CD', frequency: 523.25 },
];

export function useBubbleGame() {
  const nextBubbleId = useRef(0);
  const gameContainerRef = useRef<HTMLDivElement>(null);

  const { isPlaying, score, poppedCount, bubbles } = useBubblesStore(
    useShallow((s) => ({ isPlaying: s.isPlaying, score: s.score, poppedCount: s.poppedCount, bubbles: s.bubbles })),
  );
  const level = Math.floor(poppedCount / 15) + 1;

  const createBubble = useCallback(() => {
    if (!gameContainerRef.current) return;
    const currentLevel = Math.floor(useBubblesStore.getState().poppedCount / 15) + 1;
    const containerWidth = gameContainerRef.current.offsetWidth;
    const bubbleType = getRandomItem(BUBBLE_TYPES)!;
    const size = 40 + Math.random() * 60;

    const newBubble: BubbleData = {
      id: nextBubbleId.current++,
      x: Math.random() * Math.max(0, containerWidth - size),
      y: window.innerHeight + size,
      size,
      color: bubbleType.color,
      speed: 1 + Math.random() * 2 + currentLevel * 0.3,
      frequency: bubbleType.frequency,
    };

    useBubblesStore.getState().addBubble(newBubble);
  }, []);

  const handleBubblePop = useCallback((bubbleId: number, frequency: number) => {
    useBubblesStore.getState().popBubble(bubbleId, frequency > 0);
    if (frequency > 0) playTone(frequency, 800, 0.3);
  }, []);

  // First bubble shortly after the round starts (cleared if the round stops first)
  useEffect(() => {
    if (!isPlaying) return;
    const id = setTimeout(createBubble, 200);
    return () => clearTimeout(id);
  }, [isPlaying, createBubble]);

  // Manage bubble creation interval — recreates only when isPlaying or level changes
  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = Math.max(800, 2000 - level * 100);
    // No new bubbles in a hidden tab: they would all be waiting, piled up, on the way back.
    const id = setInterval(() => { if (!isPageHidden()) createBubble(); }, intervalMs);
    return () => clearInterval(id);
  }, [isPlaying, level, createBubble]);

  // Leaving the page ends the round, so coming back starts from the start screen
  useEffect(() => () => useBubblesStore.getState().resetGame(), []);

  const startGame = () => { useBubblesStore.getState().startGame(); };
  const stopGame = () => { useBubblesStore.getState().stopGame(); };
  const resetGame = () => { useBubblesStore.getState().resetGame(); };

  return { gameContainerRef, startGame, stopGame, resetGame, handleBubblePop, isPlaying, score, level, poppedCount, bubbles };
}
