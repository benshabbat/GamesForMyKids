'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import { speakHebrew, cancelSpeech } from '@/lib/utils/speech/speaker';
import { shuffle } from '@/lib/utils/game/cardUtils';
import { getRandomItem } from '@/lib/utils';
import { INGREDIENTS, RECIPES } from './cookingData';
import { amountPhrase, countWord, ingredientLabel, withNikud } from './cookingPhrases';

const SHELF_SIZE = 6;
type Phase = 'menu' | 'cooking' | 'step-done' | 'recipe-done' | 'game-done';

export function useCookingGame() {
  const [phase, setPhase] = useState<Phase>('menu');
  const [recipeIdx, setRecipeIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [tapped, setTapped] = useState(0);
  const [shelf, setShelf] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState(false);
  const [score, setScore] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const speakTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Refs for stale-closure–free handleIngredientTap
  const phaseRef = useRef<Phase>('menu');
  const recipeIdxRef = useRef(0);
  const stepIdxRef = useRef(0);
  const tappedRef = useRef(0);

  // Keep refs in sync with state
  phaseRef.current    = phase;
  recipeIdxRef.current = recipeIdx;
  stepIdxRef.current  = stepIdx;
  tappedRef.current   = tapped;

  const buildShelf = useCallback((targetKey: string) => {
    const others = Object.keys(INGREDIENTS).filter(k => k !== targetKey);
    const distractors = shuffle(others).slice(0, SHELF_SIZE - 1);
    setShelf(shuffle([targetKey, ...distractors]));
  }, []);

  const beginStep = useCallback((rIdx: number, sIdx: number) => {
    const recipe = RECIPES[rIdx];
    if (!recipe) return;
    const step = recipe.steps[sIdx];
    if (!step) return;
    setTapped(0);
    buildShelf(step.ingredient);
    const amount = amountPhrase(step.ingredient, step.count);
    if (speakTimerRef.current) clearTimeout(speakTimerRef.current);
    speakTimerRef.current = setTimeout(() => void speakHebrew(`הוֹסֵף ${withNikud(amount)}!`, { interrupt: true }), 200);
  }, [buildShelf]);

  const startGame = useCallback(() => {
    const order = Array.from({ length: RECIPES.length }, (_, i) => i);
    const idx = getRandomItem(order)!;
    setRecipeIdx(idx);
    setStepIdx(0);
    setTapped(0);
    setScore(0);
    setPhase('cooking');
    beginStep(idx, 0);
  }, [beginStep]);

  const handleIngredientTap = useCallback((key: string) => {
    if (phaseRef.current !== 'cooking') return;
    const rIdx = recipeIdxRef.current;
    const sIdx = stepIdxRef.current;
    const recipe = RECIPES[rIdx];
    if (!recipe) return;
    const step = recipe.steps[sIdx];
    if (!step) return;

    if (key !== step.ingredient) {
      setWrongFlash(true);
      void speakHebrew('לֹא נָכוֹן, נַסֵּה שׁוּב!', { interrupt: true });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setWrongFlash(false), 600);
      return;
    }

    const newTapped = tappedRef.current + 1;
    setTapped(newTapped);
    tappedRef.current = newTapped;

    if (newTapped < step.count) {
      const remaining = step.count - newTapped;
      void speakHebrew(`עוֹד ${withNikud(countWord(remaining, INGREDIENTS[step.ingredient]?.fem))}!`, { interrupt: true });
      return;
    }

    void speakHebrew(`כֵּן! ${withNikud(amountPhrase(step.ingredient, step.count))}!`, { interrupt: true });
    setScore(s => s + 10 * step.count);
    setPhase('step-done');
    phaseRef.current = 'step-done';

    timerRef.current = setTimeout(() => {
      const nextStep = sIdx + 1;
      if (nextStep < recipe.steps.length) {
        setStepIdx(nextStep);
        stepIdxRef.current = nextStep;
        setPhase('cooking');
        phaseRef.current = 'cooking';
        beginStep(rIdx, nextStep);
      } else {
        setPhase('recipe-done');
        phaseRef.current = 'recipe-done';
        if (speakTimerRef.current) clearTimeout(speakTimerRef.current);
        speakTimerRef.current = setTimeout(() => void speakHebrew(`הֵכַנְתָּ ${withNikud(recipe.name)}! מְעֻלֶּה!`, { interrupt: true }), 100);
      }
    }, 1200);
  }, [beginStep]);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (speakTimerRef.current) clearTimeout(speakTimerRef.current);
    cancelSpeech();
  }, []);

  return {
    phase, recipeIdx, stepIdx, tapped, shelf, wrongFlash, score,
    setRecipeIdx, setStepIdx, setPhase,
    startGame, beginStep, handleIngredientTap,
    recipe: RECIPES[recipeIdx] ?? null,
    step: RECIPES[recipeIdx]?.steps[stepIdx] ?? null,
    RECIPES, INGREDIENTS, ingredientLabel, countWord, amountPhrase,
  };
}
