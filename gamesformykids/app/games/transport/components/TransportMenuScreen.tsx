'use client';
import type { TransportType } from '../data/transport';
import { TYPE_STYLES } from '../data/transport';
import MenuScreen, { MENU_LOOKS, MenuOptions } from '@/components/game/shared/MenuScreen';

interface Props {
  types: readonly TransportType[];
  onStart: (type: TransportType) => void;
}

export default function TransportMenuScreen({ types, onStart }: Props) {
  return (
    <MenuScreen
      look={MENU_LOOKS.plain}
      gradientClass="from-sky-50 to-blue-100"
      titleColor="text-blue-700"
      emoji="🚗"
      title="כלי תחבורה"
      description="גלה כלי רכב מהיבשה, הים והאוויר!"
    >
      <MenuOptions
        items={types}
        onSelect={(type) => onStart(type)}
        className="grid grid-cols-2 gap-3 mb-8 w-full max-w-sm"
        itemClassName={(type) => `py-3 px-4 rounded-xl font-bold text-white shadow-md active:scale-95 transition bg-gradient-to-r ${TYPE_STYLES[type].color} ${type === 'הכל' ? 'col-span-2' : ''}`}
        renderItem={(type) => `${TYPE_STYLES[type].icon} ${type}`}
      />
    </MenuScreen>
  );
}
