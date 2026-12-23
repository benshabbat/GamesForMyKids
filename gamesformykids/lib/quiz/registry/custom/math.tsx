'use client';
import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { QuizResultScreen } from '@/components/game/quiz';
import { makeQuizGame } from '../../makeQuizGame';
import { makeStandardQuizGame } from './standardQuizGame';
import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import ClockFace from '@/components/game/quiz/screens/ClockFace';
import { useClockGame } from '@/lib/quiz/useClockGame';
import { useSequencesGame } from '@/lib/quiz/useSequencesGame';
import { useDivisionGame } from '@/lib/quiz/useDivisionGame';
import { usePatternsGame } from '@/lib/quiz/usePatternsGame';
import QuizGameSkeleton from '@/components/ui/QuizGameSkeleton';

// Options must be object literals (Turbopack static analysis requirement)
const ClockQuestion      = dynamic(() => import('@/components/game/quiz/screens/ClockQuestion'), { loading: () => <QuizGameSkeleton /> });
const ClockResultScreen  = dynamic(() => import('@/components/game/quiz/screens/ClockResultScreen'), { loading: () => <QuizGameSkeleton /> });
const SequencesQuestion  = dynamic(() => import('@/components/game/quiz/screens/SequencesQuestion'), { loading: () => <QuizGameSkeleton /> });
const PatternQuestion    = dynamic(() => import('@/components/game/quiz/screens/PatternQuestion'), { loading: () => <QuizGameSkeleton /> });
const DivisionQuestion     = dynamic(() => import('@/components/game/quiz/screens/DivisionQuestion'), { loading: () => <QuizGameSkeleton /> });

/** Numbers, time and patterns quiz games. */
export const MATH_QUIZ_GAMES: Record<string, ComponentType> = {
  'clock': makeQuizGame(
    useClockGame,
    ({ current, choices, startGame, selectAnswer, restart }) => ({
      menu: (
        <MenuScreen
          gradientClass="from-violet-50 to-indigo-100" titleColor="text-indigo-800 dark:text-indigo-300" descriptionColor="text-indigo-600 dark:text-indigo-300"
          emoji={<span className="flex justify-center"><ClockFace hour={10} minute={10} size={128} /></span>} title="הכרת השעון" description="ראה את השעון — בחר את השעה הנכונה!"
          startLabel="🕐 התחל!" buttonClass="from-violet-500 to-indigo-600" onStart={startGame}
        />
      ),
      question: current ? <ClockQuestion current={current} choices={choices} onSelect={selectAnswer} /> : null,
      result:   <ClockResultScreen onRestart={restart} />,
    }),
  ),

  'sequences': makeQuizGame(
    useSequencesGame,
    ({ level, levels, current, choices, startGame, selectAnswer, restart }) => ({
      menu: (
        <MenuScreen
          gradientClass="from-sky-50 to-cyan-100" titleColor="text-cyan-800 dark:text-cyan-300" descriptionColor="text-cyan-700 dark:text-cyan-300"
          emoji="🔢" title="סדרות מספרים" description="מה המספר הבא בסדרה?"
        >
          <MenuOptions
            items={levels} getKey={(_, i) => i} onSelect={(lv) => startGame(lv)} className="grid grid-cols-2 gap-3"
            itemClassName="p-4 rounded-2xl text-white shadow-lg hover:scale-105 active:scale-95 transition-transform text-start bg-gradient-to-br from-cyan-700 to-sky-700 font-bold"
            renderItem={(lv) => <><div className="text-xl font-black mb-1">{lv.emoji} {lv.label}</div><div className="text-sm">{lv.desc}</div></>}
          />
        </MenuScreen>
      ),
      question: current ? <SequencesQuestion level={level} current={current} choices={choices as number[]} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="sky" />,
    }),
  ),

  'division': makeStandardQuizGame(useDivisionGame, {
    menu:   { emoji: '➗', title: 'חילוק', description: '12 ÷ 3 = ? — חלק פריטים לקבוצות שוות!', theme: 'blue', buttonLabel: '➗ בואו נחלק!' },
    result: { theme: 'blue' },
    current: (s) => s.current,
    question: (current, { choices, selectAnswer }) => <DivisionQuestion current={current} choices={choices as string[]} onSelect={selectAnswer} />,
  }),

  'patterns': makeStandardQuizGame(usePatternsGame, {
    menu:   { emoji: '🔵🔴', title: 'זיהוי דפוסים', description: '🔴🔵🔴🔵🔴❓ — מה בא הלאה?', theme: 'sky', buttonLabel: '🔵 בואו נגלה!' },
    result: { theme: 'sky' },
    current: (s) => s.current,
    question: (current, { selectAnswer }) => <PatternQuestion current={current} onSelect={selectAnswer} />,
  }),
};
