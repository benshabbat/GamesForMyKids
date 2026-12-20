'use client';
import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { makeQuizGame } from '../../makeQuizGame';
import { makeStandardQuizGame } from './standardQuizGame';
import { QuizResultScreen, CategoryIndexedQuestion } from '@/components/game/quiz';
import MenuScreen, { MENU_LOOKS, MenuOptions, type MenuLook } from '@/components/game/shared/MenuScreen';
import { useTriviaCategoriesGame } from '@/lib/quiz/useTriviaCategoriesGame';
import { useHumanBodyGame } from '@/lib/quiz/useHumanBodyGame';
import { useTriviaGame } from '@/lib/quiz/useTriviaGame';
import { useScienceGame } from '@/lib/quiz/useScienceGame';
import { useNatureGame } from '@/lib/quiz/useNatureGame';
import { useIsraelGame } from '@/lib/quiz/useIsraelGame';
import { useSoccerGame } from '@/lib/quiz/useSoccerGame';
import { useLifeCyclesGame } from '@/lib/quiz/useLifeCyclesGame';
import type { TriviaCatCategory, TriviaCatDifficulty } from '@/lib/quiz/data/trivia-categories';
import { NATURE_CATEGORIES, NATURE_CATEGORY_COLORS as NATURE_COLORS } from '@/lib/quiz/data/nature';
import type { SoccerCategory } from '@/lib/quiz/data/soccer';
import { ISRAEL_CATEGORIES, ISRAEL_CATEGORY_COLORS as ISRAEL_COLORS } from '@/lib/quiz/data/israel';
import { BODY_CATEGORIES, BODY_CATEGORY_LABELS, CATEGORY_GRADIENT_COLORS as BODY_COLORS } from '@/lib/quiz/data/body';
import { TOPICS as SCIENCE_TOPICS, TOPIC_EMOJIS as SCIENCE_EMOJIS } from '@/lib/quiz/data/science';
import { TRIVIA_CATEGORIES, TRIVIA_CATEGORY_EMOJIS } from '@/lib/quiz/data/trivia';
import QuizGameSkeleton from '@/components/ui/QuizGameSkeleton';

// Options must be object literals (Turbopack static analysis requirement)
const TriviaCategoryPicker = dynamic(() => import('@/components/game/quiz/screens/TriviaCategoryPicker'), { loading: () => <QuizGameSkeleton /> });
const TriviaCategoriesQuestion = dynamic(() => import('@/components/game/quiz/screens/TriviaCategoriesQuestion'), { loading: () => <QuizGameSkeleton /> });
const HumanBodyQuestion  = dynamic(() => import('@/components/game/quiz/screens/HumanBodyQuestion'), { loading: () => <QuizGameSkeleton /> });
const TriviaQuestion     = dynamic(() => import('@/components/game/quiz/screens/TriviaQuestion'), { loading: () => <QuizGameSkeleton /> });
const ScienceQuestion    = dynamic(() => import('@/components/game/quiz/screens/ScienceQuestion'), { loading: () => <QuizGameSkeleton /> });
const SoccerMenuScreen   = dynamic(() => import('@/app/games/soccer/components/SoccerMenuScreen'), { loading: () => <QuizGameSkeleton /> });
const SoccerQuestion     = dynamic(() => import('@/app/games/soccer/components/SoccerQuestion'), { loading: () => <QuizGameSkeleton /> });
const SoccerResultScreen = dynamic(() => import('@/app/games/soccer/components/SoccerResultScreen'), { loading: () => <QuizGameSkeleton /> });
const LifeCyclesQuestion = dynamic(() => import('@/components/game/quiz/screens/LifeCyclesQuestion'), { loading: () => <QuizGameSkeleton /> });

// Menu looks/classes shared by the category and topic menus below.
const QUIZ_CATEGORY_LOOK: MenuLook = { ...MENU_LOOKS.quiz, emoji: 'text-6xl mb-6', description: 'mb-4' };
const TOPIC_ALL_BTN = 'w-full mb-5 p-5 rounded-2xl text-white font-bold text-xl shadow-lg hover:scale-105 active:scale-95 transition-transform bg-gradient-to-l';
const TOPIC_BTN = 'p-4 rounded-2xl font-bold text-start shadow-md hover:scale-105 active:scale-95 transition-transform';
const topicLabel = (emoji: string, topic: string) => <><div className="text-3xl mb-1">{emoji}</div><div>{topic}</div></>;

/** General-knowledge, science, nature and places quiz games. */
export const KNOWLEDGE_QUIZ_GAMES: Record<string, ComponentType> = {
  'trivia-categories': makeQuizGame(
    useTriviaCategoriesGame,
    ({ current, choices, correctLabel, difficulty, streak, startGame, selectAnswer, restart }) => ({
      menu:     <TriviaCategoryPicker onStart={startGame as (cat: TriviaCatCategory, diff: TriviaCatDifficulty) => void} />,
      question: current ? <TriviaCategoriesQuestion current={current} choices={choices as string[]} correctLabel={correctLabel as string} difficulty={difficulty as TriviaCatDifficulty} streak={streak as number} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="amber" />,
    }),
  ),
  'human-body': makeQuizGame(
    useHumanBodyGame,
    ({ currentQuestion, choices, startGame, selectAnswer, restart }) => ({
      menu: (
        <MenuScreen
          look={MENU_LOOKS.plain} gradientClass="from-red-50 to-pink-100" titleColor="text-red-700"
          emoji="🦴" title="גוף האדם" description="גלה את הפלאות של גוף האדם!"
        >
          <MenuOptions
            items={BODY_CATEGORIES} onSelect={(cat) => startGame(cat)} className="grid grid-cols-2 gap-3 mb-8 w-full max-w-sm"
            itemClassName={(cat) => `py-3 px-4 rounded-xl font-bold text-white shadow-md active:scale-95 transition-transform bg-gradient-to-r ${BODY_COLORS[cat] ?? 'from-gray-500 to-gray-700'} ${cat === 'הכל' ? 'col-span-2' : ''}`}
            renderItem={(cat) => BODY_CATEGORY_LABELS[cat]}
          />
        </MenuScreen>
      ),
      question: currentQuestion ? <HumanBodyQuestion currentQuestion={currentQuestion} choices={choices} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="red" />,
    }),
  ),

  'trivia': makeQuizGame(
    useTriviaGame,
    ({ current, choices, correctLabel, startGame, selectAnswer, restart }) => ({
      menu: (
        <MenuScreen
          look={MENU_LOOKS.page} gradientClass="from-amber-50 to-yellow-100" titleColor="text-amber-800" descriptionColor="text-amber-600"
          emoji="🎯" title="ידע כללי" description="בחר נושא או שחק הכל!"
        >
          <button onClick={() => startGame('all')} className={`${TOPIC_ALL_BTN} from-amber-600 to-yellow-700`}>🎯 שאלות מכל הנושאים!</button>
          <MenuOptions
            items={TRIVIA_CATEGORIES} onSelect={(cat) => startGame(cat)} className="grid grid-cols-2 gap-3"
            itemClassName={`${TOPIC_BTN} bg-white border-2 border-amber-200 hover:border-amber-400 hover:bg-amber-50 text-gray-700`}
            renderItem={(cat) => topicLabel(TRIVIA_CATEGORY_EMOJIS[cat], cat)}
          />
        </MenuScreen>
      ),
      question: current ? <TriviaQuestion current={current} choices={choices} correctLabel={correctLabel} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="amber" />,
    }),
  ),

  'science': makeQuizGame(
    useScienceGame,
    ({ current, choices, correctLabel, startGame, selectAnswer, restart }) => ({
      menu: (
        <MenuScreen
          look={MENU_LOOKS.page} gradientClass="from-cyan-50 to-indigo-100" titleColor="text-indigo-800" descriptionColor="text-indigo-600"
          emoji="🔬" title="מדע לילדים" description="גלה סודות המדע!"
        >
          <button onClick={() => startGame('all')} className={`${TOPIC_ALL_BTN} from-cyan-600 to-indigo-600`}>🌟 כל הנושאים</button>
          <MenuOptions
            items={SCIENCE_TOPICS} onSelect={(topic) => startGame(topic)} className="grid grid-cols-2 gap-3"
            itemClassName={`${TOPIC_BTN} bg-white border-2 border-indigo-200 hover:border-indigo-400 text-indigo-800`}
            renderItem={(topic) => topicLabel(SCIENCE_EMOJIS[topic], topic)}
          />
        </MenuScreen>
      ),
      question: current ? <ScienceQuestion current={current} choices={choices} correctLabel={correctLabel} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="cyan" />,
    }),
  ),

  'nature': makeQuizGame(
    useNatureGame,
    ({ current, choices, correctLabel, startGame, selectAnswer, restart }) => ({
      menu: (
        <MenuScreen
          look={QUIZ_CATEGORY_LOOK} gradientClass="from-green-50 to-emerald-100" titleColor="text-green-700"
          emoji="🌱" title="עולם הטבע" description="בחר קטגוריה ולמד על הטבע!"
        >
          <MenuOptions
            items={NATURE_CATEGORIES} onSelect={(cat) => startGame(cat)} className="grid grid-cols-3 gap-2 mb-6"
            itemClassName={(cat) => `py-3 rounded-xl font-bold text-sm transition-opacity shadow hover:opacity-90 ${NATURE_COLORS[cat] ?? 'bg-gray-400 text-white'}`}
          />
        </MenuScreen>
      ),
      question: current ? <CategoryIndexedQuestion current={current} choices={choices} correctLabel={correctLabel} onSelect={selectAnswer} theme="green" categoryColors={NATURE_COLORS} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="green" />,
    }),
  ),

  'israel': makeQuizGame(
    useIsraelGame,
    ({ current, choices, correctLabel, startGame, selectAnswer, restart }) => ({
      menu: (
        <MenuScreen
          look={QUIZ_CATEGORY_LOOK} gradientClass="from-blue-50 to-cyan-100" titleColor="text-blue-700"
          emoji="🇮🇱" title="ישראל שלי" description="בחר קטגוריה ובחן את הידע שלך!"
        >
          <MenuOptions
            items={ISRAEL_CATEGORIES} onSelect={(cat) => startGame(cat)} className="grid grid-cols-3 gap-2 mb-6"
            itemClassName={(cat) => `py-3 px-2 rounded-xl font-bold text-sm transition-opacity shadow hover:opacity-90 ${ISRAEL_COLORS[cat] ?? 'bg-gray-400 text-white'}`}
          />
        </MenuScreen>
      ),
      question: current ? <CategoryIndexedQuestion current={current} choices={choices} correctLabel={correctLabel} onSelect={selectAnswer} theme="blue" categoryColors={ISRAEL_COLORS} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="blue" />,
    }),
  ),

  'soccer': makeQuizGame(
    useSoccerGame,
    ({ current, showGoal, startGame, selectAnswer, restart }) => ({
      menu:     <SoccerMenuScreen onStart={startGame as (cat: SoccerCategory) => void} />,
      question: current ? <SoccerQuestion current={current} showGoal={showGoal} onSelect={selectAnswer} /> : null,
      result:   <SoccerResultScreen onRestart={restart} />,
    }),
  ),

  'life-cycles': makeStandardQuizGame(useLifeCyclesGame, {
    menu:   { emoji: '🦋', title: 'מחזור חיים', description: 'סדר את שלבי מחזור החיים בסדר הנכון!', theme: 'green', buttonLabel: '🌱 בואו נסדר!' },
    result: { theme: 'green' },
    current: (s) => s.current,
    question: (current, { completeLifeCycle }) => <LifeCyclesQuestion current={current} onComplete={completeLifeCycle as () => void} />,
  }),
};
