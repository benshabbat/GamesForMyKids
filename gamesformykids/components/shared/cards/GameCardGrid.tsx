'use client';

import { ComponentTypes } from "@/lib/types";
import { useGridFillers } from "@/hooks";
import { useCardGridInteractions } from "@/hooks/shared/ui/useCardGridInteractions";
import { getItemKey, isSameItem } from "./gameCardGridUtils";
import { CardTooltip } from "./CardTooltip";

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
            {/* English name only: the Hebrew fun fact names the item ("סוסים יכולים…"), so hovering the
                cards gave the answer away. It is shown after a correct answer, in the celebration. */}
            {tooltipKey === itemKey && englishLabel && <CardTooltip label={englishLabel} />}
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
