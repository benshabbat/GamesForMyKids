'use client';

import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import { TzaddikStory } from '../data/tzadikim';

interface StoryMenuViewProps {
  stories: TzaddikStory[];
  currentIndex: number;
  score: number;
  maxScore: number;
  onSelectStory: (index: number) => void;
}

export default function StoryMenuView({
  stories,
  currentIndex,
  score,
  maxScore,
  onSelectStory,
}: StoryMenuViewProps) {
  return (
    <MenuScreen
      gradientClass="from-amber-50 via-yellow-50 to-orange-100"
      titleColor="text-amber-800 dark:text-amber-300"
      descriptionColor="text-amber-600 dark:text-amber-300"
      emoji="📜"
      title="סיפורי צדיקים"
      description="למד על גדולי ישראל ומה שלמדנו מהם"
      hint={score > 0 && <>⭐ {score} / {maxScore} נקודות</>}
    >
      <MenuOptions
        items={stories}
        getKey={(story) => story.id}
        onSelect={(_, index) => onSelectStory(index)}
        className="flex flex-col gap-3"
        itemClassName={(story, index) => `
          w-full text-start p-3 rounded-2xl border-2 transition duration-200
          shadow-sm hover:shadow-md hover:scale-[1.01] active:scale-[0.99]
          ${index < currentIndex
            ? 'bg-green-50 border-green-300 opacity-80'
            : index === currentIndex
            ? `bg-gradient-to-l ${story.bgGradient} border-amber-400 ring-2 ring-amber-300`
            : 'bg-white border-gray-200 hover:border-amber-300'
          }
        `}
        renderItem={(story, index) => (
          <span className="flex items-center gap-3">
            <span className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 bg-gradient-to-br ${story.color} shadow-md`}>
              {story.emoji}
            </span>
            <span className="flex-1 min-w-0">
              <span className="flex items-center gap-2 flex-wrap">
                <span className="text-lg font-bold text-gray-800">{story.name}</span>
                {index < currentIndex && <span className="text-green-500">✅</span>}
                {index === currentIndex && (
                  <span className="text-xs bg-amber-700 text-white rounded-full px-2 py-0.5 font-bold">
                    ► הבא
                  </span>
                )}
              </span>
              <span className="block text-gray-600 text-sm">{story.shortTitle}</span>
              <span className="block text-gray-600 text-xs mt-0.5">{story.years}</span>
            </span>
          </span>
        )}
      />
    </MenuScreen>
  );
}
