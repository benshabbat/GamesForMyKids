'use client';
import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { makeQuizGame } from '../../makeQuizGame';
import { makeStandardQuizGame } from './standardQuizGame';
import { QuizResultScreen } from '@/components/game/quiz';
import MenuScreen, { MENU_LOOKS, MenuOptions } from '@/components/game/shared/MenuScreen';
import { useColorMixGame } from '@/lib/quiz/useColorMixGame';
import { useSortingGame } from '@/lib/quiz/useSortingGame';
import { useCityBuilderGame } from '@/lib/quiz/useCityBuilderGame';
import { useSoundQuizGame } from '@/app/games/sound-quiz/useSoundQuizGame';
import { SOUND_CATEGORIES, CATEGORY_LABELS as SOUND_LABELS } from '@/app/games/sound-quiz/data/soundClips';
import { useDressUpGame, type ClothingItem, type Zone } from '@/app/games/dress-up/useDressUpGame';
import QuizGameSkeleton from '@/components/ui/QuizGameSkeleton';

// Options must be object literals (Turbopack static analysis requirement)
const ColorMixQuestion   = dynamic(() => import('@/components/game/quiz/screens/ColorMixQuestion'), { loading: () => <QuizGameSkeleton /> });
const SortingQuestion    = dynamic(() => import('@/components/game/quiz/screens/SortingQuestion'), { loading: () => <QuizGameSkeleton /> });
const CityBuilderStage     = dynamic(() => import('@/components/game/quiz/screens/CityBuilderStage'),   { loading: () => <QuizGameSkeleton /> });
const SoundQuizQuestion    = dynamic(() => import('@/app/games/sound-quiz/components/SoundQuizQuestion'), { loading: () => <QuizGameSkeleton /> });
const DressUpQuestion      = dynamic(() => import('@/app/games/dress-up/components/DressUpQuestion'), { loading: () => <QuizGameSkeleton /> });

/** Colour, sorting, sound, building and dress-up quiz games. */
export const ACTIVITY_QUIZ_GAMES: Record<string, ComponentType> = {
  'color-mix': makeStandardQuizGame(useColorMixGame, {
    menu:   { emoji: '🎨', title: 'ערבוב צבעים', description: 'מה מקבלים כשמערבבים שני צבעים?', theme: 'violet', buttonLabel: '🖌️ בואו נערבב!' },
    result: { theme: 'violet' },
    current: (s) => s.current,
    question: (current, { selectAnswer }) => <ColorMixQuestion mix={current.mix} choices={current.choices} onSelect={selectAnswer} />,
  }),

  'sorting': makeStandardQuizGame(useSortingGame, {
    menu:   { emoji: '🗂️', title: 'מיון לקטגוריות', description: 'כלב או כסא? — מיין כל פריט לקטגוריה שלו!', theme: 'emerald', buttonLabel: '🗂️ בואו נמיין!' },
    result: { theme: 'emerald' },
    current: (s) => s.current,
    question: (current, { selectAnswer }) => <SortingQuestion current={current} onSelect={selectAnswer} />,
  }),

  'city-builder': makeStandardQuizGame(useCityBuilderGame, {
    menu:   { emoji: '🏙️', title: 'בנה את העיר', description: 'ענה נכון — ובנה בניין חדש בעיר! 10 שאלות מכל התחומים.', theme: 'sky', buttonLabel: '🏗️ בואו לבנות!' },
    result: { theme: 'sky', title: 'העיר שלך מוכנה!', subtitle: 'כל הכבוד על הבניין!' },
    current: (s) => s.current,
    question: (current, { choices, selectAnswer }) => <CityBuilderStage current={current} choices={choices as string[]} onSelect={selectAnswer} />,
  }),

  'sound-quiz': makeQuizGame(
    useSoundQuizGame,
    ({ current, choicesRevealed, startGame, playSound, replaySound, selectAnswer, restart }) => ({
      menu: (
        <MenuScreen
          look={MENU_LOOKS.picker} background="linear-gradient(135deg, #e8f5e9 0%, #e3f2fd 100%)" titleColor="text-teal-800" descriptionColor="text-teal-700"
          emoji="🔊" title="מה הצליל?" description="שמע את הצליל ובחר מה עשה אותו!"
        >
          <MenuOptions
            items={['all', ...SOUND_CATEGORIES] as const} onSelect={(cat) => startGame(cat)} className="flex flex-col gap-3"
            itemClassName={(cat) => cat === 'all'
              ? 'bg-gradient-to-r from-teal-700 to-cyan-700 text-white font-bold py-3 rounded-2xl text-lg shadow-md hover:opacity-90 active:scale-95 transition-all'
              : 'bg-white border-2 border-teal-200 hover:border-teal-400 hover:bg-teal-50 text-gray-700 font-bold py-3 rounded-2xl transition-all active:scale-95'}
            renderItem={(cat) => (cat === 'all' ? '🎲 כל הצלילים!' : SOUND_LABELS[cat])}
          />
        </MenuScreen>
      ),
      question: current ? <SoundQuizQuestion current={current} choicesRevealed={choicesRevealed as boolean} onPlaySound={playSound as () => void} onReplaySound={replaySound as () => void} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="teal" title="כל הכבוד!" />,
    }),
  ),

  'dress-up': makeStandardQuizGame(useDressUpGame, {
    menu: {
      emoji: '👗',
      title: 'לבוש את הדמות',
      description: 'הקשב לשם הבגד ובחר את הנכון!',
      theme: 'rose',
      buttonLabel: '🎮 התחל!',
      preview: (
        <div className="flex gap-4 text-lg text-purple-600 flex-wrap justify-center">
          <span>👕 יומיומי</span>
          <span>🧥 עונתי</span>
          <span>🎓 מקצועי</span>
        </div>
      ),
    },
    result: ({ dressed }) => ({
      theme: 'rose',
      headerContent: (
        <div className="mb-2">
          <div className="text-6xl mb-2">🧑</div>
          <p className="text-purple-700 font-bold mb-2 text-sm">הדמות שלך:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {Object.values(dressed as Partial<Record<Zone, ClothingItem>>).map((item) => (
              <span key={item.name} className="text-3xl" title={item.hebrew}>{item.emoji}</span>
            ))}
            {Object.values(dressed as Partial<Record<Zone, ClothingItem>>).length === 0 && (
              <span className="text-gray-400 text-sm">אין פריטים</span>
            )}
          </div>
        </div>
      ),
    }),
    current: (s) => s.current,
    question: (current, { choices, dressed, wrongFlash, selectAnswer }) => (
      <DressUpQuestion
        current={current}
        choices={choices as ClothingItem[]}
        dressed={dressed as Partial<Record<Zone, ClothingItem>>}
        wrongFlash={wrongFlash as boolean}
        onSelect={selectAnswer}
      />
    ),
  }),
};
