'use client';
import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useTzedakahStore } from './tzedakahStore';
import { useKeyboardControls } from '@/hooks/shared/game-controls';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { isPageHidden } from '@/lib/utils/game/pageHidden';

export function useCharityCoinGame() {
  const { isMobile, gameWidth, gameHeight, basketX, basketWidth, basketHeight,
          gameStarted, score, gameTime, collectedCoins, coins } =
    useTzedakahStore(useShallow((s) => ({
      isMobile: s.isMobile, gameWidth: s.gameWidth, gameHeight: s.gameHeight,
      basketX: s.basketX, basketWidth: s.basketWidth, basketHeight: s.basketHeight,
      gameStarted: s.gameStarted, score: s.score, gameTime: s.gameTime,
      collectedCoins: s.collectedCoins, coins: s.coins,
    })));

  const { startGame, moveBasket, stepBasket, setViewportWidth, tickCoins, spawnCoin, timerTick } =
    useTzedakahStore(useShallow((s) => ({
      startGame: s.startGame, moveBasket: s.moveBasket, stepBasket: s.stepBasket,
      setViewportWidth: s.setViewportWidth, tickCoins: s.tickCoins, spawnCoin: s.spawnCoin,
      timerTick: s.timerTick,
    })));

  // Save once per game: playing → time is up.
  const phase = gameStarted ? 'playing' : gameTime <= 0 ? 'result' : 'menu';
  const { saveGameResultRef } = useGameCompletion('tzedakah');
  usePhaseGameCompletion(phase, saveGameResultRef, () => ({ score, level: 1 }), ['result']);

  useEffect(() => {
    const check = () => setViewportWidth(window.innerWidth);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [setViewportWidth]);

  useEffect(() => {
    if (!gameStarted) return;
    const id = setInterval(() => { if (!isPageHidden()) tickCoins(); }, 16);
    return () => clearInterval(id);
  }, [gameStarted, tickCoins]);

  useEffect(() => {
    if (!gameStarted) return;
    const id = setInterval(() => { if (!isPageHidden()) spawnCoin(); }, 800);
    return () => clearInterval(id);
  }, [gameStarted, spawnCoin]);

  useEffect(() => {
    if (!gameStarted) return;
    const id = setInterval(() => { if (!isPageHidden()) timerTick(); }, 1000);
    return () => clearInterval(id);
  }, [gameStarted, timerTick]);

  useKeyboardControls({
    ArrowLeft: () => stepBasket(-1),
    ArrowRight: () => stepBasket(1),
  }, gameStarted && !isMobile);

  // Pointer x inside the play field: the field's border (clientLeft) is not part of it.
  const fieldX = (el: HTMLElement, clientX: number) => clientX - el.getBoundingClientRect().left - el.clientLeft;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    moveBasket(fieldX(e.currentTarget, e.clientX) - basketWidth / 2);
  };

  // Used for touchstart too, so a tap puts the basket under the finger without having to drag.
  // No preventDefault: React touch listeners are passive (it only logs a warning) and the
  // field's touch-action: none already stops the page from scrolling.
  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (touch) moveBasket(fieldX(e.currentTarget, touch.clientX) - basketWidth / 2);
  };

  return { isMobile, gameWidth, gameHeight, basketX, basketWidth, basketHeight, gameStarted,
           score, gameTime, collectedCoins, coins, startGame, handleMouseMove, handleTouchMove };
}
