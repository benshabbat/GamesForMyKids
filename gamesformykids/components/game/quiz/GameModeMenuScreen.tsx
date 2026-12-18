'use client';

import MenuScreenLayout, { type MenuHeaderProps } from './MenuScreenLayout';

interface ModeItem {
  emoji: string;
  label: string;
  desc: string;
}

interface Props<T extends ModeItem> extends MenuHeaderProps {
  items: readonly T[];
  buttonClassName: string;
  layout?: 'flex' | 'grid-2' | 'grid-3';
  /** When true, renders emoji as a large side icon; otherwise inline with label */
  sideIcon?: boolean;
  onStart: (item: T) => void;
}

export default function GameModeMenuScreen<T extends ModeItem>({
  items,
  buttonClassName,
  layout = 'flex',
  sideIcon = false,
  onStart,
  ...header
}: Props<T>) {
  const listClass = layout === 'grid-2'
    ? 'grid grid-cols-2 gap-4'
    : layout === 'grid-3'
    ? 'grid grid-cols-3 gap-4'
    : 'flex flex-col gap-4';

  return (
    <MenuScreenLayout {...header}>
      <div className={listClass}>
        {items.map((item, i) => (
          <button
            key={i}
            onClick={() => onStart(item)}
            className={`p-5 rounded-2xl text-white shadow-lg hover:scale-105 active:scale-95 transition-transform text-start ${sideIcon ? 'flex items-center gap-4' : ''} ${buttonClassName}`}
          >
            {sideIcon ? (
              <>
                <span className="text-4xl">{item.emoji}</span>
                <div>
                  <div className="text-xl font-bold">{item.label}</div>
                  <div className="text-base opacity-80">{item.desc}</div>
                </div>
              </>
            ) : (
              <>
                <div className="text-2xl font-black mb-1">{item.emoji} {item.label}</div>
                <div className="text-sm opacity-80">{item.desc}</div>
              </>
            )}
          </button>
        ))}
      </div>
    </MenuScreenLayout>
  );
}
