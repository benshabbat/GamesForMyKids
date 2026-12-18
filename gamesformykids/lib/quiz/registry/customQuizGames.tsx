'use client';
import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { makeQuizGame } from '../makeQuizGame';
import { QuizMenuScreen, QuizResultScreen, CategoryIndexedQuestion } from '@/components/game/quiz';
import MenuScreen, { MENU_LOOKS, MenuOptions, type MenuLook } from '@/components/game/shared/MenuScreen';
import ClockFace from '@/components/game/quiz/screens/ClockFace';
import { useNikudGame } from '@/lib/quiz/useNikudGame';
import { useDivisionGame } from '@/lib/quiz/useDivisionGame';
import { useStoryBuilderGame } from '@/lib/quiz/useStoryBuilderGame';
import { useRiddlesProGame } from '@/lib/quiz/useRiddlesProGame';
import { useTriviaCategoriesGame } from '@/lib/quiz/useTriviaCategoriesGame';
import { useCityBuilderGame } from '@/lib/quiz/useCityBuilderGame';
import { useWordWheelGame } from '@/lib/quiz/useWordWheelGame';
import { useSoundQuizGame } from '@/app/games/sound-quiz/useSoundQuizGame';
import { SOUND_CATEGORIES, CATEGORY_LABELS as SOUND_LABELS } from '@/app/games/sound-quiz/data/soundClips';
import { useNikudDragGame } from '@/app/games/nikud-drag/useNikudDragGame';
import { useDressUpGame, type ClothingItem, type Zone } from '@/app/games/dress-up/useDressUpGame';

// Hooks — small, kept static so tree-shaking inlines only what's used
import { useClockGame } from '@/lib/quiz/useClockGame';
import { usePhonicsGame } from '@/lib/quiz/usePhonicsGame';
import { useColorMixGame } from '@/lib/quiz/useColorMixGame';
import { useSequencesGame } from '@/lib/quiz/useSequencesGame';
import { useHumanBodyGame } from '@/lib/quiz/useHumanBodyGame';
import { useTriviaGame } from '@/lib/quiz/useTriviaGame';
import { useScienceGame } from '@/lib/quiz/useScienceGame';
import { useNatureGame } from '@/lib/quiz/useNatureGame';
import { useIsraelGame } from '@/lib/quiz/useIsraelGame';
import { useSoccerGame } from '@/lib/quiz/useSoccerGame';
import { useSortingGame } from '@/lib/quiz/useSortingGame';
import { usePatternsGame } from '@/lib/quiz/usePatternsGame';
import { useLifeCyclesGame } from '@/lib/quiz/useLifeCyclesGame';

// Category data constants needed synchronously in render props
import type { TriviaCatCategory, TriviaCatDifficulty } from '@/lib/quiz/data/trivia-categories';
import { NATURE_CATEGORIES, NATURE_CATEGORY_COLORS as NATURE_COLORS } from '@/lib/quiz/data/nature';
import type { SoccerCategory } from '@/lib/quiz/data/soccer';
import { ISRAEL_CATEGORIES, ISRAEL_CATEGORY_COLORS as ISRAEL_COLORS } from '@/lib/quiz/data/israel';
import { BODY_CATEGORIES, BODY_CATEGORY_LABELS, CATEGORY_GRADIENT_COLORS as BODY_COLORS } from '@/lib/quiz/data/body';
import { TOPICS as SCIENCE_TOPICS, TOPIC_EMOJIS as SCIENCE_EMOJIS } from '@/lib/quiz/data/science';
import { TRIVIA_CATEGORIES, TRIVIA_CATEGORY_EMOJIS } from '@/lib/quiz/data/trivia';

import QuizGameSkeleton from '@/components/ui/QuizGameSkeleton';

// Screen components — lazy-loaded so each game page only downloads its own screens
// Options must be object literals (Turbopack static analysis requirement)
const WordWheelQuestion    = dynamic(() => import('@/components/game/quiz/screens/WordWheelQuestion'),   { loading: () => <QuizGameSkeleton /> });
const RiddleProQuestion  = dynamic(() => import('@/components/game/quiz/screens/RiddleProQuestion'), { loading: () => <QuizGameSkeleton /> });
const TriviaCategoryPicker = dynamic(() => import('@/components/game/quiz/screens/TriviaCategoryPicker'), { loading: () => <QuizGameSkeleton /> });
const TriviaCategoriesQuestion = dynamic(() => import('@/components/game/quiz/screens/TriviaCategoriesQuestion'), { loading: () => <QuizGameSkeleton /> });
const ClockQuestion      = dynamic(() => import('@/components/game/quiz/screens/ClockQuestion'), { loading: () => <QuizGameSkeleton /> });
const ClockResultScreen  = dynamic(() => import('@/components/game/quiz/screens/ClockResultScreen'), { loading: () => <QuizGameSkeleton /> });
const ColorMixQuestion   = dynamic(() => import('@/components/game/quiz/screens/ColorMixQuestion'), { loading: () => <QuizGameSkeleton /> });
const SequencesQuestion  = dynamic(() => import('@/components/game/quiz/screens/SequencesQuestion'), { loading: () => <QuizGameSkeleton /> });
const HumanBodyQuestion  = dynamic(() => import('@/components/game/quiz/screens/HumanBodyQuestion'), { loading: () => <QuizGameSkeleton /> });
const TriviaQuestion     = dynamic(() => import('@/components/game/quiz/screens/TriviaQuestion'), { loading: () => <QuizGameSkeleton /> });
const ScienceQuestion    = dynamic(() => import('@/components/game/quiz/screens/ScienceQuestion'), { loading: () => <QuizGameSkeleton /> });
const SoccerMenuScreen   = dynamic(() => import('@/app/games/soccer/components/SoccerMenuScreen'), { loading: () => <QuizGameSkeleton /> });
const SoccerQuestion     = dynamic(() => import('@/app/games/soccer/components/SoccerQuestion'), { loading: () => <QuizGameSkeleton /> });
const SoccerResultScreen = dynamic(() => import('@/app/games/soccer/components/SoccerResultScreen'), { loading: () => <QuizGameSkeleton /> });
const PhonicsQuestion    = dynamic(() => import('@/components/game/quiz/screens/PhonicsQuestion'), { loading: () => <QuizGameSkeleton /> });
const SortingQuestion    = dynamic(() => import('@/components/game/quiz/screens/SortingQuestion'), { loading: () => <QuizGameSkeleton /> });
const PatternQuestion    = dynamic(() => import('@/components/game/quiz/screens/PatternQuestion'), { loading: () => <QuizGameSkeleton /> });
const LifeCyclesQuestion = dynamic(() => import('@/components/game/quiz/screens/LifeCyclesQuestion'), { loading: () => <QuizGameSkeleton /> });
const NikudQuestion        = dynamic(() => import('@/components/game/quiz/screens/NikudQuestion'), { loading: () => <QuizGameSkeleton /> });
const DivisionQuestion     = dynamic(() => import('@/components/game/quiz/screens/DivisionQuestion'), { loading: () => <QuizGameSkeleton /> });
const StoryBuilderQuestion = dynamic(() => import('@/components/game/quiz/screens/StoryBuilderQuestion'), { loading: () => <QuizGameSkeleton /> });
const StoryBuilderResult   = dynamic(() => import('@/components/game/quiz/screens/StoryBuilderResult'), { loading: () => <QuizGameSkeleton /> });
const CityBuilderStage     = dynamic(() => import('@/components/game/quiz/screens/CityBuilderStage'),   { loading: () => <QuizGameSkeleton /> });
const SoundQuizQuestion    = dynamic(() => import('@/app/games/sound-quiz/components/SoundQuizQuestion'), { loading: () => <QuizGameSkeleton /> });
const NikudDragQuestion    = dynamic(() => import('@/app/games/nikud-drag/components/NikudDragQuestion'), { loading: () => <QuizGameSkeleton /> });
const DressUpQuestion      = dynamic(() => import('@/app/games/dress-up/components/DressUpQuestion'), { loading: () => <QuizGameSkeleton /> });

// Menu looks/classes shared by the category and topic menus below.
const QUIZ_CATEGORY_LOOK: MenuLook = { ...MENU_LOOKS.quiz, emoji: 'text-6xl mb-6', description: 'mb-4' };
const CLOCK_LOOK: MenuLook = {
  frame: 'min-h-screen p-6 flex items-center',
  card: 'max-w-md mx-auto w-full text-center',
  emoji: 'flex justify-center mb-4',
  title: 'text-3xl font-bold mb-3',
  description: 'mb-8',
  button: 'w-full py-5 rounded-2xl text-white font-bold text-2xl shadow-xl hover:opacity-90 active:scale-95 transition-[transform,opacity]',
};
const TOPIC_ALL_BTN = 'w-full mb-5 p-5 rounded-2xl text-white font-bold text-xl shadow-lg hover:scale-105 active:scale-95 transition-transform bg-gradient-to-l';
const TOPIC_BTN = 'p-4 rounded-2xl font-bold text-start shadow-md hover:scale-105 active:scale-95 transition-transform';
const topicLabel = (emoji: string, topic: string) => <><div className="text-3xl mb-1">{emoji}</div><div>{topic}</div></>;

/**
 * Games built with makeQuizGame — custom hooks, menus as MenuScreen configs, lazy-loaded question/result screens.
 * Opening /games/clock does NOT download soccer/phonics/nature screens (and vice versa).
 */
export const CUSTOM_QUIZ_GAMES: Record<string, ComponentType> = {
  'trivia-categories': makeQuizGame(
    useTriviaCategoriesGame,
    ({ current, choices, correctLabel, difficulty, streak, startGame, selectAnswer, restart }) => ({
      menu:     <TriviaCategoryPicker onStart={startGame as (cat: TriviaCatCategory, diff: TriviaCatDifficulty) => void} />,
      question: current ? <TriviaCategoriesQuestion current={current} choices={choices as string[]} correctLabel={correctLabel as string} difficulty={difficulty as TriviaCatDifficulty} streak={streak as number} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="amber" />,
    }),
  ),

  'riddles-pro': makeQuizGame(
    useRiddlesProGame,
    ({ current, choices, cluesRevealed, answersShown, questionNumber, total, score, lastPoints, lastCorrect, revealClue, showAnswers, selectAnswer, startGame, restart }) => ({
      menu:     <QuizMenuScreen emoji="🧩" title="חידות מדורגות" description="השב מוקדם יותר — קבל יותר נקודות! עד 3 נקודות לחידה!" theme="violet" buttonLabel="🧩 בואו ניגש!" onStart={startGame} />,
      question: current ? <RiddleProQuestion current={current} choices={choices as string[]} cluesRevealed={cluesRevealed as number} answersShown={answersShown as boolean} questionNumber={questionNumber as number} total={total as number} score={score} lastPoints={lastPoints as number | null} lastCorrect={lastCorrect as boolean | null} onRevealClue={revealClue as () => void} onShowAnswers={showAnswers as () => void} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="violet" />,
    }),
  ),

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

  'color-mix': makeQuizGame(
    useColorMixGame,
    ({ current, startGame, selectAnswer, restart }) => ({
      menu:     <QuizMenuScreen emoji="🎨" title="ערבוב צבעים" description="מה מקבלים כשמערבבים שני צבעים?" theme="violet" buttonLabel="🖌️ בואו נערבב!" onStart={startGame} />,
      question: current ? <ColorMixQuestion mix={current.mix} choices={current.choices} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="violet" />,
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
            itemClassName="p-5 rounded-2xl text-white shadow-lg hover:scale-105 active:scale-95 transition-transform text-start bg-gradient-to-br from-cyan-500 to-sky-600 font-bold"
            renderItem={(lv) => <><div className="text-2xl font-black mb-1">{lv.emoji} {lv.label}</div><div className="text-sm opacity-80">{lv.desc}</div></>}
          />
        </MenuScreen>
      ),
      question: current ? <SequencesQuestion level={level} current={current} choices={choices as number[]} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="sky" />,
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
            itemClassName={(cat) => `py-3 px-4 rounded-xl font-bold text-white shadow-md active:scale-95 transition-transform bg-gradient-to-r ${BODY_COLORS[cat] ?? 'from-gray-400 to-gray-600'} ${cat === 'הכל' ? 'col-span-2' : ''}`}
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
          <button onClick={() => startGame('all')} className={`${TOPIC_ALL_BTN} from-amber-500 to-yellow-500`}>🎯 שאלות מכל הנושאים!</button>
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
          <button onClick={() => startGame('all')} className={`${TOPIC_ALL_BTN} from-cyan-500 to-indigo-600`}>🌟 כל הנושאים</button>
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

  'phonics': makeQuizGame(
    usePhonicsGame,
    ({ current, choices, startGame, selectAnswer, restart }) => ({
      menu:     <QuizMenuScreen emoji="🔊" title="פוניקה עברית" description="שמע צליל ובחר את האות הנכונה!" theme="violet" buttonLabel="🔊 בואו נתחיל!" onStart={startGame} />,
      question: current ? <PhonicsQuestion current={current} choices={choices as string[]} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="violet" />,
    }),
  ),

  'sorting': makeQuizGame(
    useSortingGame,
    ({ current, startGame, selectAnswer, restart }) => ({
      menu:     <QuizMenuScreen emoji="🗂️" title="מיון לקטגוריות" description="כלב או כסא? — מיין כל פריט לקטגוריה שלו!" theme="emerald" buttonLabel="🗂️ בואו נמיין!" onStart={startGame} />,
      question: current ? <SortingQuestion current={current} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="emerald" />,
    }),
  ),

  'patterns': makeQuizGame(
    usePatternsGame,
    ({ current, startGame, selectAnswer, restart }) => ({
      menu:     <QuizMenuScreen emoji="🔵🔴" title="זיהוי דפוסים" description="🔴🔵🔴🔵🔴❓ — מה בא הלאה?" theme="sky" buttonLabel="🔵 בואו נגלה!" onStart={startGame} />,
      question: current ? <PatternQuestion current={current} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="sky" />,
    }),
  ),

  'life-cycles': makeQuizGame(
    useLifeCyclesGame,
    ({ current, startGame, completeLifeCycle, restart }) => ({
      menu:     <QuizMenuScreen emoji="🦋" title="מחזור חיים" description="סדר את שלבי מחזור החיים בסדר הנכון!" theme="green" buttonLabel="🌱 בואו נסדר!" onStart={startGame} />,
      question: current ? <LifeCyclesQuestion current={current} onComplete={completeLifeCycle as () => void} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="green" />,
    }),
  ),

  'nikud': makeQuizGame(
    useNikudGame,
    ({ current, choices, startGame, selectAnswer, restart }) => ({
      menu:     <QuizMenuScreen emoji="🔤" title="ניקוד עברי" description="זהה את הניקוד — פַּתַח, חִירִיק, חוֹלָם ועוד!" theme="violet" buttonLabel="🔤 בואו נלמד!" onStart={startGame} />,
      question: current ? <NikudQuestion current={current} choices={choices as string[]} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="violet" />,
    }),
  ),

  'division': makeQuizGame(
    useDivisionGame,
    ({ current, choices, startGame, selectAnswer, restart }) => ({
      menu:     <QuizMenuScreen emoji="➗" title="חילוק" description="12 ÷ 3 = ? — חלק פריטים לקבוצות שוות!" theme="blue" buttonLabel="➗ בואו נחלק!" onStart={startGame} />,
      question: current ? <DivisionQuestion current={current} choices={choices as string[]} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="blue" />,
    }),
  ),

  'city-builder': makeQuizGame(
    useCityBuilderGame,
    ({ current, choices, startGame, selectAnswer, restart }) => ({
      menu:     <QuizMenuScreen emoji="🏙️" title="בנה את העיר" description="ענה נכון — ובנה בניין חדש בעיר! 10 שאלות מכל התחומים." theme="sky" buttonLabel="🏗️ בואו לבנות!" onStart={startGame} />,
      question: current ? <CityBuilderStage current={current} choices={choices as string[]} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="sky" title="העיר שלך מוכנה!" subtitle="כל הכבוד על הבניין!" />,
    }),
  ),

  'story-builder': makeQuizGame(
    useStoryBuilderGame,
    ({ story, currentBlank, currentBlankIdx, filledWords, completedStory, startGame, selectWord, restart }) => ({
      menu:     <QuizMenuScreen emoji="📖" title="בניית סיפור" description="מלא את החסר — בנה סיפור מצחיק בעברית!" theme="amber" buttonLabel="📖 בואו נכתוב!" onStart={startGame} />,
      question: currentBlank ? <StoryBuilderQuestion story={story} currentBlank={currentBlank} currentBlankIdx={currentBlankIdx} filledWords={filledWords} onSelect={selectWord} /> : null,
      result:   completedStory ? <StoryBuilderResult story={story} completedStory={completedStory} onRestart={restart} /> : <QuizResultScreen onRestart={restart} theme="amber" />,
    }),
  ),

  'word-wheel': makeQuizGame(
    useWordWheelGame,
    ({ current, choices, startGame, selectAnswer, restart }) => ({
      menu:     <QuizMenuScreen emoji="🎡" title="ספין של מילים" description="סובב את הגלגל וגלה אות — אחר כך מצא מילה שמתחילה בה!" theme="violet" buttonLabel="🌀 בואו לסובב!" onStart={startGame} />,
      question: current ? <WordWheelQuestion current={current} choices={choices as string[]} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="violet" title="כל הכבוד!" />,
    }),
  ),

  'sound-quiz': makeQuizGame(
    useSoundQuizGame,
    ({ current, choicesRevealed, startGame, playSound, replaySound, selectAnswer, restart }) => ({
      menu: (
        <MenuScreen
          look={MENU_LOOKS.picker} background="linear-gradient(135deg, #e8f5e9 0%, #e3f2fd 100%)" titleColor="text-teal-800" descriptionColor="text-teal-600"
          emoji="🔊" title="מה הצליל?" description="שמע את הצליל ובחר מה עשה אותו!"
        >
          <MenuOptions
            items={['all', ...SOUND_CATEGORIES] as const} onSelect={(cat) => startGame(cat)} className="flex flex-col gap-3"
            itemClassName={(cat) => cat === 'all'
              ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold py-3 rounded-2xl text-lg shadow-md hover:opacity-90 active:scale-95 transition-all'
              : 'bg-white border-2 border-teal-200 hover:border-teal-400 hover:bg-teal-50 text-gray-700 font-bold py-3 rounded-2xl transition-all active:scale-95'}
            renderItem={(cat) => (cat === 'all' ? '🎲 כל הצלילים!' : SOUND_LABELS[cat])}
          />
        </MenuScreen>
      ),
      question: current ? <SoundQuizQuestion current={current} choicesRevealed={choicesRevealed as boolean} onPlaySound={playSound as () => void} onReplaySound={replaySound as () => void} onSelect={selectAnswer} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="teal" title="כל הכבוד!" />,
    }),
  ),

  'nikud-drag': makeQuizGame(
    useNikudDragGame,
    ({ current, choices, wrongFlash, startGame, selectNikud, restart, replay }) => ({
      menu:     <QuizMenuScreen emoji="🔤" title="ניקוד חי" description="שמע הברה — בחר את הניקוד הנכון!" theme="violet" buttonLabel="בואו נתחיל!" onStart={startGame} />,
      question: current ? <NikudDragQuestion current={current} choices={choices} wrongFlash={wrongFlash as boolean} onSelect={selectNikud as (id: string) => void} onReplay={replay as () => void} /> : null,
      result:   <QuizResultScreen onRestart={restart} theme="violet" />,
    }),
  ),

  'dress-up': makeQuizGame(
    useDressUpGame,
    ({ current, choices, dressed, wrongFlash, startGame, selectAnswer, restart }) => ({
      menu: (
        <QuizMenuScreen
          emoji="👗"
          title="לבוש את הדמות"
          description="הקשב לשם הבגד ובחר את הנכון!"
          theme="rose"
          buttonLabel="🎮 התחל!"
          preview={
            <div className="flex gap-4 text-lg text-purple-500 flex-wrap justify-center">
              <span>👕 יומיומי</span>
              <span>🧥 עונתי</span>
              <span>🎓 מקצועי</span>
            </div>
          }
          onStart={startGame}
        />
      ),
      question: current ? (
        <DressUpQuestion
          current={current}
          choices={choices as ClothingItem[]}
          dressed={dressed as Partial<Record<Zone, ClothingItem>>}
          wrongFlash={wrongFlash as boolean}
          onSelect={selectAnswer}
        />
      ) : null,
      result: (
        <QuizResultScreen
          onRestart={restart}
          theme="rose"
          headerContent={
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
          }
        />
      ),
    }),
  ),
};
