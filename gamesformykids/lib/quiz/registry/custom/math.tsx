'use client';
import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { QuizResultScreen } from '@/components/game/quiz';
import { makeQuizGame } from '../../makeQuizGame';
import { makeStandardQuizGame } from './standardQuizGame';
import MenuScreen, { MENU_LOOKS, MenuOptions, type MenuLook } from '@/components/game/shared/MenuScreen';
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

const CLOCK_LOOK: MenuLook = {
  frame: 'min-h-screen p-6 flex items-center',
  card: 'max-w-md mx-auto w-full text-center',
  emoji: 'flex justify-center mb-4',
  title: 'text-3xl font-bold mb-3',
  description: 'mb-8',
  button: 'w-full py-5 rounded-2xl text-white font-bold text-2xl shadow-xl hover:opacity-90 active:scale-95 transition-[transform,opacity]',
};

/** Numbers, time and patterns quiz games. */
export const MATH_QUIZ_GAMES: Record<string, ComponentType> = {
  'clock': makeQuizGame(
    useClockGame,
    ({ current, choices, startGame, selectAnswer, restart }) => ({
      menu: (
        <MenuScreen
          look={CLOCK_LOOK} gradientClass="from-violet-50 to-indigo-100" titleColor="text-indigo-800" descriptionColor="text-indigo-600"
          emoji={<ClockFace hour={10} minute={10} size={160} />} title="הכרת השעון" description="ראה את השעון — בחר את השעה הנכונה!"
          startLabel="🕐 התחל!" buttonClass="bg-gradient-to-l from-violet-500 to-indigo-600" onStart={startGame}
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
          look={MENU_LOOKS.page} gradientClass="from-sky-50 to-cyan-100" titleColor="text-cyan-800" descriptionColor="text-cyan-600"
          emoji="🔢" title="סדרות מספרים" description="מה המספר הבא בסדרה?"
        >
          <MenuOptions
            items={levels} getKey={(_, i) => i} onSelect={(lv) => startGame(lv)} className="grid grid-cols-2 gap-4"
            itemClassName="p-5 rounded-2xl text-white shadow-lg hover:scale-105 active:scale-95 transition-transform text-start bg-gradient-to-br from-cyan-700 to-sky-700 font-bold"
            renderItem={(lv) => <><div className="text-2xl font-black mb-1">{lv.emoji} {lv.label}</div><div className="text-sm">{lv.desc}</div></>}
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
