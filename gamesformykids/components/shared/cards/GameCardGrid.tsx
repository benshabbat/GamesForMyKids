'use client';

import { ComponentTypes } from "@/lib/types";
import { useGridFillers } from "@/hooks";
import { useCardGridInteractions } from "@/hooks/shared/ui/useCardGridInteractions";
import { getItemKey, isSameItem } from "./gameCardGridUtils";

type GameItemType = ComponentTypes.GameItemType;
type GameCardGridProps<T extends GameItemType> = ComponentTypes.GameCardGridProps<T>;

export function GameCardGrid<T extends GameItemType>({
  items,
  currentChallenge,
  gridCols = "grid-cols-2 md:grid-cols-3",
  maxWidth = "max-w-3xl",
  gap = "gap-6",
  compareKey = 'name' as keyof T,
  renderCustomCard,
  focusedIdx,
}: GameCardGridProps<T>) {
  const fillerCount = useGridFillers(
    items.length,
    typeof gridCols === 'string' ? gridCols : { mobile: gridCols, tablet: gridCols, desktop: gridCols }
  );

  const { tooltipKey, shakeKey, shake, getTooltipHandlers, setItemRef } = useCardGridInteractions(focusedIdx);

  return (
    <div className={`grid ${gridCols} ${gap} ${maxWidth} mx-auto`}>
      {items.map((item, idx) => {
        const isCorrect = isSameItem(item, currentChallenge, compareKey);
        const isFocused = typeof focusedIdx === 'number' && focusedIdx === idx;

        const itemKey = getItemKey(item, compareKey);
        const itemObj = item as unknown as Record<string, unknown>;
        const hasEnglish = typeof item === 'object' && item !== null && 'english' in item;
        const englishLabel = hasEnglish ? String(itemObj.english) : null;
        const funFact = hasEnglish && 'funFact' in item ? String(itemObj.funFact) : null;

        return (
          <div
            key={itemKey}
            ref={setItemRef(idx)}
            tabIndex={-1}
            aria-current={isFocused ? 'true' : undefined}
            className={`relative outline-none ${isFocused ? 'ring-4 ring-blue-400 ring-offset-2 rounded-3xl' : ''} ${shakeKey === itemKey ? 'animate-shake' : ''}`}
            // A wrong pick shakes its card; the game itself handles the answer through the card's own onClick.
            onClickCapture={currentChallenge && !isCorrect ? () => shake(itemKey) : undefined}
            {...(englishLabel ? getTooltipHandlers(itemKey) : {})}
          >
            {tooltipKey === itemKey && englishLabel && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 pointer-events-none" dir="ltr">
                <div className="bg-gray-900 text-white text-sm rounded-lg px-3 py-1.5 text-center shadow-lg whitespace-nowrap">
                  <div className="font-semibold">{englishLabel}</div>
                  {funFact && <div className="text-xs text-gray-300 mt-0.5">{funFact}</div>}
                </div>
                <div className="w-2 h-2 bg-gray-900 rotate-45 mx-auto -mt-1" />
              </div>
            )}
            {renderCustomCard(item, isCorrect)}
          </div>
        );
      })}
      {Array.from({ length: fillerCount }).map((_, i) => (
        <div key={`filler-${i}`} aria-hidden="true" className="invisible" />
      ))}
    </div>
  );
}
