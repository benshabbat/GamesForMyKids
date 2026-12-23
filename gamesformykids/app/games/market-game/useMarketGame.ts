'use client';

import { useEffect, useRef } from 'react';
import { useMarketStore, type Difficulty } from './marketStore';
import { orderSpeech } from './marketData';
import { speakHebrew } from '@/lib/utils/speech/speaker';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { isPageHidden } from '@/lib/utils/game/pageHidden';

const DIFFICULTY_LEVEL: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };

export function useMarketGame() {
  const phase = useMarketStore((s) => s.phase);
  const customer = useMarketStore((s) => s.customer);
  const cart = useMarketStore((s) => s.cart);
  const score = useMarketStore((s) => s.score);
  const customersServed = useMarketStore((s) => s.customersServed);
  const totalCustomers = useMarketStore((s) => s.totalCustomers);
  const feedback = useMarketStore((s) => s.feedback);
  const difficulty = useMarketStore((s) => s.difficulty);
  const confirming = useMarketStore((s) => s.confirming);
  const startGame = useMarketStore((s) => s.startGame);
  const addToCart = useMarketStore((s) => s.addToCart);
  const removeFromCart = useMarketStore((s) => s.removeFromCart);
  const clearCart = useMarketStore((s) => s.clearCart);
  const confirmSale = useMarketStore((s) => s.confirmSale);
  const advanceCustomer = useMarketStore((s) => s.advanceCustomer);
  const tickTimer = useMarketStore((s) => s.tickTimer);
  const restart = useMarketStore((s) => s.restart);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Save once per game (playing → result). Score = correct sales.
  const { saveGameResultRef } = useGameCompletion('market-game');
  usePhaseGameCompletion(phase, saveGameResultRef, () => ({ score, level: DIFFICULTY_LEVEL[difficulty] }), ['result']);

  // Advance to the next customer a beat after showing sale feedback
  useEffect(() => {
    if (!confirming) return;
    const timeout = setTimeout(() => advanceCustomer(), 1200);
    return () => clearTimeout(timeout);
  }, [confirming, advanceCustomer]);

  useEffect(() => {
    if (phase === 'playing' && customer) {
      timerRef.current = setInterval(() => { if (!isPageHidden()) tickTimer(); }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
    // customer.id identifies when a new customer arrives — no need to add the full object
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, customer?.id, tickTimer]);

  // Speak the order when a new customer arrives
  const spokenOrder = customer && phase === 'playing' ? orderSpeech(customer) : null;
  const customerId = customer?.id;
  useEffect(() => {
    if (!customerId || !spokenOrder) return;
    const id = setTimeout(() => speakHebrew(spokenOrder, { interrupt: true }), 300);
    return () => clearTimeout(id);
  }, [customerId, spokenOrder]);

  const repeatOrder = () => {
    if (customer) speakHebrew(orderSpeech(customer), { interrupt: true });
  };

  return {
    phase, customer, cart, score, customersServed, totalCustomers, feedback, difficulty,
    startGame, addToCart, removeFromCart, clearCart, confirmSale, restart, repeatOrder,
  };
}
