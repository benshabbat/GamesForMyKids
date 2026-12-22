'use client';

import { useRef, useState } from 'react';
import { TZADIKIM_STORIES, TzaddikStory } from './data/tzadikim';
import { useQuizQuestionState } from '@/lib/quiz/useQuizQuestionState';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';

type GamePhase = 'menu' | 'story' | 'quiz' | 'result' | 'complete';

export function useTzadikimGame() {
  const [phase, setPhase] = useState<GamePhase>('menu');
  const [storyIndex, setStoryIndex] = useState(0);
  // Correct answers per story (keyed by story index). Retaking a story's quiz — back to the
  // menu, then the same story again — replaces its entry instead of adding to the total, so
  // the score can never pass maxScore.
  const [storyScores, setStoryScores] = useState<Record<number, number>>({});

  const currentStory: TzaddikStory = TZADIKIM_STORIES[storyIndex]!;
  const totalStories = TZADIKIM_STORIES.length;
  const maxScore = TZADIKIM_STORIES.reduce((sum, s) => sum + s.questions.length, 0);
  const score = Object.values(storyScores).reduce((sum, n) => sum + n, 0);
  const storyScore = storyScores[storyIndex] ?? 0;

  const { saveGameResultRef } = useGameCompletion('tzadikim');
  const startTimeRef = useRef(0);

  const {
    questionIndex,
    selected,
    isCorrect,
    currentQuestion,
    totalQuestions,
    selectAnswer,
    nextQuestion,
    resetQuestionState,
  } = useQuizQuestionState({
    questions: currentStory.questions,
    onCorrect: () => setStoryScores(prev => ({ ...prev, [storyIndex]: (prev[storyIndex] ?? 0) + 1 })),
    onComplete: () => setPhase('result'),
  });

  const startStory = (index: number) => {
    if (startTimeRef.current === 0) startTimeRef.current = Date.now();
    setStoryIndex(index);
    resetQuestionState();
    setPhase('story');
  };

  const startQuiz = () => {
    resetQuestionState();
    setStoryScores(prev => ({ ...prev, [storyIndex]: 0 }));
    setPhase('quiz');
  };

  const nextStory = () => {
    if (storyIndex < totalStories - 1) {
      setStoryIndex(prev => prev + 1);
      resetQuestionState();
      setPhase('story');
    } else {
      // The final summary shows `score` — save that same number, once, on reaching it.
      saveGameResultRef.current({
        score,
        level: 1,
        durationSeconds: Math.round((Date.now() - startTimeRef.current) / 1000),
      });
      setPhase('complete');
    }
  };

  const backToMenu = () => setPhase('menu');

  const restartGame = () => {
    setPhase('menu');
    setStoryIndex(0);
    setStoryScores({});
    startTimeRef.current = 0;
    resetQuestionState();
  };

  const progressPercent = Math.round((storyIndex / totalStories) * 100);

  return {
    phase,
    storyIndex,
    questionIndex,
    score,
    storyScore,
    maxScore,
    selected,
    isCorrect,
    currentStory,
    currentQuestion,
    totalStories,
    totalQuestions,
    progressPercent,
    stories: TZADIKIM_STORIES,
    startStory,
    startQuiz,
    backToMenu,
    selectAnswer,
    nextQuestion,
    nextStory,
    restartGame,
  };
}
