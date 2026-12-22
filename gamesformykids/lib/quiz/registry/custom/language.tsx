'use client';
import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { makeQuizGame } from '../../makeQuizGame';
import { QuizMenuScreen, QuizResultScreen } from '@/components/game/quiz';
import { makeStandardQuizGame } from './standardQuizGame';
import { useNikudGame } from '@/lib/quiz/useNikudGame';
import { useStoryBuilderGame } from '@/lib/quiz/useStoryBuilderGame';
import { useRiddlesProGame } from '@/lib/quiz/useRiddlesProGame';
import { useWordWheelGame } from '@/lib/quiz/useWordWheelGame';
import { useNikudDragGame } from '@/app/games/nikud-drag/useNikudDragGame';
import QuizGameSkeleton from '@/components/ui/QuizGameSkeleton';

// Options must be object literals (Turbopack static analysis requirement)
const WordWheelQuestion    = dynamic(() => import('@/components/game/quiz/screens/WordWheelQuestion'),   { loading: () => <QuizGameSkeleton /> });
const RiddleProQuestion  = dynamic(() => import('@/components/game/quiz/screens/RiddleProQuestion'), { loading: () => <QuizGameSkeleton /> });
const NikudQuestion        = dynamic(() => import('@/components/game/quiz/screens/NikudQuestion'), { loading: () => <QuizGameSkeleton /> });
const StoryBuilderQuestion = dynamic(() => import('@/components/game/quiz/screens/StoryBuilderQuestion'), { loading: () => <QuizGameSkeleton /> });
const StoryBuilderResult   = dynamic(() => import('@/components/game/quiz/screens/StoryBuilderResult'), { loading: () => <QuizGameSkeleton /> });
const NikudDragQuestion    = dynamic(() => import('@/app/games/nikud-drag/components/NikudDragQuestion'), { loading: () => <QuizGameSkeleton /> });

/** Hebrew-language quiz games (riddles, nikud, words, stories). */
export const LANGUAGE_QUIZ_GAMES: Record<string, ComponentType> = {
  'riddles-pro': makeStandardQuizGame(useRiddlesProGame, {
    menu:   { emoji: '🧩', title: 'חידות מדורגות', description: 'השב מוקדם יותר — קבל יותר נקודות! עד 3 נקודות לחידה!', theme: 'violet', buttonLabel: '🧩 בואו ניגש!' },
    // Show the 1–3 points per riddle the child earned, not the generic correct-answers × 10.
    result: ({ score }) => ({ theme: 'violet', points: score }),
    current: (s) => s.current,
    question: (current, { choices, cluesRevealed, answersShown, questionNumber, total, score, lastPoints, lastCorrect, revealClue, showAnswers, selectAnswer }) =>
      <RiddleProQuestion current={current} choices={choices as string[]} cluesRevealed={cluesRevealed as number} answersShown={answersShown as boolean} questionNumber={questionNumber as number} total={total as number} score={score} lastPoints={lastPoints as number | null} lastCorrect={lastCorrect as boolean | null} onRevealClue={revealClue as () => void} onShowAnswers={showAnswers as () => void} onSelect={selectAnswer} />,
  }),

  'nikud': makeStandardQuizGame(useNikudGame, {
    menu:   { emoji: 'אָ', title: 'ניקוד עברי', description: 'זהה את הניקוד — פַּתַח, חִירִיק, חוֹלָם ועוד!', theme: 'violet', buttonLabel: '✏️ בואו נלמד!' },
    result: { theme: 'violet' },
    current: (s) => s.current,
    question: (current, { choices, selectAnswer }) => <NikudQuestion current={current} choices={choices as string[]} onSelect={selectAnswer} />,
  }),

  'story-builder': makeQuizGame(
    useStoryBuilderGame,
    ({ story, currentBlank, currentBlankIdx, filledWords, completedStory, spokenStory, startGame, selectWord, restart }) => ({
      menu:     <QuizMenuScreen emoji="📖" title="בניית סיפור" description="מלא את החסר — בנה סיפור מצחיק בעברית!" theme="amber" buttonLabel="📖 בואו נכתוב!" onStart={startGame} />,
      question: currentBlank ? <StoryBuilderQuestion story={story} currentBlank={currentBlank} currentBlankIdx={currentBlankIdx} filledWords={filledWords} onSelect={selectWord} /> : null,
      result:   completedStory ? <StoryBuilderResult story={story} completedStory={completedStory} spokenStory={spokenStory} onRestart={restart} /> : <QuizResultScreen onRestart={restart} theme="amber" />,
    }),
  ),

  'word-wheel': makeStandardQuizGame(useWordWheelGame, {
    menu:   { emoji: '🎡', title: 'ספין של מילים', description: 'סובב את הגלגל וגלה אות — אחר כך מצא מילה שמתחילה בה!', theme: 'violet', buttonLabel: '🌀 בואו לסובב!' },
    result: { theme: 'violet', title: 'כל הכבוד!' },
    current: (s) => s.current,
    question: (current, { choices, selectAnswer }) => <WordWheelQuestion current={current} choices={choices as string[]} onSelect={selectAnswer} />,
  }),

  'nikud-drag': makeStandardQuizGame(useNikudDragGame, {
    menu:   { emoji: 'אָ', title: 'ניקוד חי', description: 'שמע הברה — בחר את הניקוד הנכון!', theme: 'violet', buttonLabel: 'בואו נתחיל!' },
    result: { theme: 'violet' },
    current: (s) => s.current,
    question: (current, { choices, wrongFlash, selectNikud, replay }) =>
      <NikudDragQuestion current={current} choices={choices} wrongFlash={wrongFlash as boolean} onSelect={selectNikud as (id: string) => void} onReplay={replay as () => void} />,
  }),
};
