import type { DragLevel, DragItem } from '../dragSortData';
import type { ItemState } from '../dragSortStore';

type DragState = { item: DragItem; x: number; y: number };
type Toast = { text: string; ok: boolean };

// Whole class names so Tailwind generates them (a template like `grid-cols-${n}` is invisible to it).
const CATEGORY_COLS: Record<number, string> = { 2: 'grid-cols-2', 3: 'grid-cols-3' };

export function DragSortPlayScreen({
  currentLevel, itemStates,
  drag, hoverZone, toast, zoneRefs, ghostRef, onPointerDown,
}: {
  currentLevel: DragLevel;
  itemStates: Record<string, ItemState>;
  drag: DragState | null;
  hoverZone: string | null;
  toast: Toast | null;
  zoneRefs: React.MutableRefObject<Record<string, HTMLElement | null>>;
  ghostRef: React.RefObject<HTMLDivElement | null>;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>, item: DragItem) => void;
}) {
  const unplaced = currentLevel.items.filter(i => !itemStates[i.id]?.placed);
  const catCols = CATEGORY_COLS[currentLevel.categories.length] ?? 'grid-cols-2 md:grid-cols-4';

  return (
    <div dir="rtl" className="min-h-screen flex flex-col select-none" style={{ background: 'linear-gradient(135deg, #ede9fe 0%, #fce7f3 100%)' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/80 backdrop-blur">
        <span className="text-lg font-black text-purple-700 truncate min-w-0">🗂️ {currentLevel.title}</span>
        <span className="text-sm font-semibold text-gray-500 whitespace-nowrap shrink-0 ms-2">
          ✅ <bdi dir="ltr">{currentLevel.items.length - unplaced.length} / {currentLevel.items.length}</bdi>
        </span>
      </div>

      {/* Category zones */}
      <div className={`grid ${catCols} gap-3 p-3`}>
        {currentLevel.categories.map(cat => {
          const placedHere = currentLevel.items.filter(i => itemStates[i.id]?.placed && i.categoryId === cat.id);
          const isHover = hoverZone === cat.id;
          return (
            <div
              key={cat.id}
              ref={el => { zoneRefs.current[cat.id] = el; }}
              className={`rounded-2xl border-4 p-3 min-h-28 transition-all duration-150 ${cat.bg} ${isHover ? `${cat.border} scale-105 shadow-lg` : 'border-transparent'}`}
            >
              <div className="flex items-center gap-1 mb-2">
                <span className="text-xl">{cat.emoji}</span>
                <span className={`text-xs font-black ${cat.text}`}>{cat.label}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {placedHere.map(i => (
                  <span key={i.id} className="text-2xl leading-none animate-bounce" style={{ animationDuration: '0.4s', animationIterationCount: 1 }}>
                    {i.emoji}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Items to sort */}
      <div className="flex-1 p-3">
        {/* Feedback replaces the hint line in place, so it never covers the title or the zones */}
        <div className="h-9 mb-2 flex items-center justify-center" role="status" aria-live="polite">
          {toast ? (
            <span className={`px-5 py-1.5 rounded-full text-white font-bold text-sm shadow-lg ${toast.ok ? 'bg-green-500' : 'bg-red-400'}`}>
              {toast.text}
            </span>
          ) : (
            <p className="text-xs text-gray-500 font-medium">גרור כל פריט לקטגוריה הנכונה</p>
          )}
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          {unplaced.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md p-3 text-center w-20 cursor-grab active:cursor-grabbing"
              style={{ touchAction: 'none', userSelect: 'none' }}
              onPointerDown={e => onPointerDown(e, item)}
            >
              <div className="text-3xl leading-none mb-1">{item.emoji}</div>
              <div className="text-xs font-bold text-gray-600 leading-tight">{item.label}</div>
            </div>
          ))}
          {unplaced.length === 0 && (
            <p className="text-gray-600 text-sm mt-4">כל הפריטים מוינו! 🎉</p>
          )}
        </div>
      </div>

      {/* Floating ghost */}
      {drag && (
        <div
          ref={ghostRef}
          className="fixed z-50 pointer-events-none bg-white rounded-2xl shadow-2xl p-3 text-center w-22"
          style={{ left: drag.x, top: drag.y, width: 88, opacity: 0.95, transform: 'scale(1.1)' }}
        >
          <div className="text-3xl leading-none mb-1">{drag.item.emoji}</div>
          <div className="text-xs font-bold text-gray-600 leading-tight">{drag.item.label}</div>
        </div>
      )}
    </div>
  );
}
