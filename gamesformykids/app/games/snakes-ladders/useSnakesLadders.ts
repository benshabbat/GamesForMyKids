'use client';
import { useEffect, useRef } from 'react';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { useSnakesLaddersStore } from './snakesLaddersStore';
import type { SNLQuestion } from './data/questions';

/** Chance that the computer answers a snake/ladder question correctly — it must not be perfect. */
export const AI_CORRECT_CHANCE = 0.65;

export function pickAiAnswer(question: SNLQuestion, rng: () => number = Math.random): string {
  if (rng() < AI_CORRECT_CHANCE) return question.answer;
  return question.wrongOptions[Math.floor(rng() * question.wrongOptions.length)] ?? question.answer;
}

export function useSnakesLadders() {
  const store = useSnakesLaddersStore();
  const { phase, players, currentPlayer, rollDice, answerQuestion } = store;
  const { saveGameResultRef } = useGameCompletion('snakes-ladders');

  // Save the result once when a game ends. Score = the first player's final square (0-100).
  const startTimeRef = useRef(0);
  const prevPhaseRef = useRef(phase);
  useEffect(() => {
    const prev = prevPhaseRef.current;
    prevPhaseRef.current = phase;
    if (phase === 'rolling' && prev === 'menu') {
      startTimeRef.current = Date.now();
    } else if (phase === 'result' && prev !== 'result' && prev !== 'menu') {
      const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
      const score = useSnakesLaddersStore.getState().players[0].position;
      saveGameResultRef.current({ score, level: 1, durationSeconds });
    }
  }, [phase, saveGameResultRef]);

  // Auto-play AI turn
  useEffect(() => {
    const current = players[currentPlayer];
    if (!current?.isAI) return;

    if (phase === 'rolling') {
      const t = setTimeout(() => rollDice('computer'), 1200);
      return () => clearTimeout(t);
    }

    if (phase === 'quiz') {
      // The computer answers correctly only AI_CORRECT_CHANCE of the time
      const t = setTimeout(() => {
        const q = store.pendingQuestion;
        if (q) answerQuestion(pickAiAnswer(q));
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [phase, currentPlayer, players, rollDice, answerQuestion, store.pendingQuestion]);

  return store;
}
