'use client';
import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import type { CraftProject } from '@/lib/constants/craftProjects';

interface Props {
  projects: CraftProject[];
  onSelect: (id: string) => void;
}

export default function CraftMenu({ projects, onSelect }: Props) {
  return (
    <MenuScreen
      emoji="🎨"
      title="מדריך יצירה"
      description="בחר פרויקט ובצע אותו שלב אחר שלב!"
      gradientClass="from-amber-50 to-pink-100"
      titleColor="text-orange-800 dark:text-orange-300"
      descriptionColor="text-orange-700 dark:text-orange-300"
    >
      <MenuOptions
        items={projects}
        onSelect={(p) => onSelect(p.id)}
        getKey={(p) => p.id}
        className="flex flex-col gap-3"
        itemClassName={(p) => `w-full bg-linear-to-br ${p.color} text-white rounded-2xl p-4 flex items-center gap-3 shadow-lg active:scale-95 transition-transform`}
        renderItem={(p) => (
          <>
            <span className="text-4xl">{p.emoji}</span>
            <span className="text-lg font-bold text-start">{p.name}</span>
            <span className="ms-auto text-white text-sm whitespace-nowrap">{p.steps.length} שלבים</span>
          </>
        )}
      />
    </MenuScreen>
  );
}
