import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import { DRAG_LEVELS } from '../dragSortData';

export function DragSortMenuScreen({ onStart }: { onStart: (i: number) => void }) {
  return (
    <MenuScreen
      gradientClass="from-violet-100 to-pink-100"
      titleColor="text-purple-800 dark:text-purple-300"
      emoji="🗂️"
      title="מיון גרירה"
      description="גרור כל פריט לקטגוריה הנכונה!"
    >
      <MenuOptions
        items={DRAG_LEVELS}
        getKey={(level) => level.id}
        onSelect={(_, i) => onStart(i)}
        className="flex flex-col gap-3"
        itemClassName="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all active:scale-95"
        renderItem={(level, i) => <>{i + 1}. {level.title}</>}
      />
    </MenuScreen>
  );
}
