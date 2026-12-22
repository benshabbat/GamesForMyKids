'use client';
import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import type { Story } from '@/lib/constants/stories/stories';

interface Props {
  stories: Story[];
  getEndingsCount: (id: string) => number;
  onSelect: (story: Story) => void;
}

/** Number of endings a story has — counted from the data, so it can't drift (each story has 5). */
export function countEndings(story: Story): number {
  return story.nodes.filter((n) => n.isEnding).length;
}

export default function StoryMenu({ stories, getEndingsCount, onSelect }: Props) {
  return (
    <MenuScreen
      emoji="📚"
      title="ספר הרפתקאות"
      description="בחר סיפור וגלה מה יקרה!"
      gradientClass="from-indigo-50 to-fuchsia-50"
      titleColor="text-indigo-800 dark:text-indigo-300"
    >
      <MenuOptions
        items={stories}
        onSelect={(story) => onSelect(story)}
        getKey={(story) => story.id}
        className="flex flex-col gap-3"
        itemClassName={(story) => `w-full bg-gradient-to-l ${story.color} text-white rounded-2xl p-4 text-start shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform`}
        renderItem={(story) => {
          const found = getEndingsCount(story.id);
          return (
            <div className="flex items-center gap-3">
              <span className="text-4xl">{story.emoji}</span>
              <div className="flex-1">
                <h2 className="text-lg font-bold">{story.title}</h2>
                <p className="text-sm mt-0.5">{story.description}</p>
                {found > 0 && (
                  <p className="text-xs mt-1">
                    🔍 גילית {found}/{countEndings(story)} סיומים
                  </p>
                )}
              </div>
              <span className="text-2xl" aria-hidden>←</span>
            </div>
          );
        }}
      />
    </MenuScreen>
  );
}
