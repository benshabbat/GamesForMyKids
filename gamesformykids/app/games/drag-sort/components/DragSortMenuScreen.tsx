import Link from 'next/link';
import MenuScreen, { MENU_LOOKS, MenuOptions } from '@/components/game/shared/MenuScreen';
import { DRAG_LEVELS } from '../dragSortData';

export function DragSortMenuScreen({ onStart }: { onStart: (i: number) => void }) {
  return (
    <MenuScreen
      look={{ ...MENU_LOOKS.picker, card: 'bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center', title: 'text-3xl font-black mb-1', description: 'text-sm mb-6' }}
      background="linear-gradient(135deg, #a78bfa 0%, #f472b6 100%)"
      titleColor="text-purple-800"
      descriptionColor="text-gray-500"
      emoji="🗂️"
      title="מיון גרירה"
      description="גרור כל פריט לקטגוריה הנכונה!"
      footer={
        <Link href="/" className="mt-5 inline-block text-sm text-gray-400 hover:text-gray-600">
          ← חזרה לבית
        </Link>
      }
    >
      <MenuOptions
        items={DRAG_LEVELS}
        getKey={(level) => level.id}
        onSelect={(_, i) => onStart(i)}
        className="flex flex-col gap-3"
        itemClassName="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all active:scale-95"
        renderItem={(level, i) => <>{i + 1}. {level.title}</>}
      />
    </MenuScreen>
  );
}
