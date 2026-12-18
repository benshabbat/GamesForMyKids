"use client";

import { SimpleGameInstructions } from "@/components/shared";
import { SimpleGameStartButton } from "@/components/shared";
import { StartScreenHeader } from "@/components/shared";
import { ButtonCheckAudio } from "@/components/shared";
import { ComponentTypes } from "@/lib/types";
import { useUniversalGame } from "@/hooks/shared/game-state/useUniversalGame";
import { useGameStore } from "@/lib/stores/gameStore";
import { DifficultyPicker } from "@/components/game/shared/DifficultyPicker";
import { getStartScreenTone } from "./startScreenTone";
import { formatGameStep } from "@/lib/utils/game/formatGameStep";
import { GRID_CLASS } from "@/lib/constants/ui/gridLayouts";

type GenericStartScreenProps<T> = ComponentTypes.GenericStartScreenProps<T>;

/**
 * GenericStartScreen - מסך התחלה גנרי וגמיש
 * תומך בכל סוגי המשחקים עם אפשרויות עיצוב מלאות
 * כשלא מועברים props, קורא ישירות מ-useUniversalGame
 */

export default function GenericStartScreen<T>({
  title,
  subTitle,
  textColorHeader,
  textColorSubHeader,
  gameSteps,
  items,
  customOnStart,
  buttonFromColor,
  buttonToColor,
  backgroundStyle,
  itemsTitle,
  itemsDescription,
  itemsDescriptionColor,
  itemsGridClass,
  renderItem,
  customItemsRenderer,
  showAudioCheck = true,
  className = "",
  extraControls,
}: GenericStartScreenProps<T>) {
  const { config, items: hookItems, startGame, gameType } = useUniversalGame();
  const prevBest = useGameStore((s) => s.highScores[gameType ?? ""] ?? 0);

  const resolvedTitle          = title               ?? config?.title          ?? "";
  const resolvedSubTitle       = subTitle            ?? config?.subTitle        ?? "";
  const resolvedBackground     = backgroundStyle      ?? config?.colors?.background;
  const tone                   = getStartScreenTone(resolvedBackground);
  const resolvedTextHeader     = textColorHeader      ?? tone.header;
  const resolvedTextSubHeader  = textColorSubHeader   ?? tone.subHeader;
  const resolvedSteps          = gameSteps            ?? (config?.steps ? [...config.steps] : []);
  const resolvedOnStart        = customOnStart        ?? startGame;
  const resolvedFromColor      = buttonFromColor      ?? config?.colors?.button?.from;
  const resolvedToColor        = buttonToColor        ?? config?.colors?.button?.to;
  const resolvedItemsTitle     = itemsTitle           ?? config?.itemsTitle;
  const resolvedItemsDesc      = itemsDescription     ?? config?.itemsDescription;
  const resolvedItemsDescColor = itemsDescriptionColor ?? tone.body;
  const resolvedItemsGridClass = itemsGridClass       ?? config?.grid?.className ?? GRID_CLASS.default;
  const resolvedItems          = (items               ?? hookItems) as T[];

  return (
    <div
      className={`min-h-screen p-4 ${className}`}
      style={{ background: resolvedBackground }}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <StartScreenHeader
          title={resolvedTitle}
          subTitle={resolvedSubTitle}
          textColorHeader={resolvedTextHeader}
          textColorSubHeader={resolvedTextSubHeader}
        />

        {/* הסבר המשחק */}
        <SimpleGameInstructions
          title="איך משחקים?"
          instructions={resolvedSteps.map(formatGameStep)}
          showSteps={true}
          variant="detailed"
        />

        {/* בחירת רמת קושי */}
        <DifficultyPicker labelClassName={tone.muted} />

        {/* כפתור התחלה */}
        <SimpleGameStartButton
          customOnStart={resolvedOnStart}
          fromColor={resolvedFromColor}
          toColor={resolvedToColor}
        />

        {/* שיא אישי */}
        {prevBest > 0 && (
          <p className={`${tone.muted} text-base mt-3 font-medium`}>
            🏆 השיא שלך: {prevBest} — נסה לשבור אותו!
          </p>
        )}

        {/* כפתור בדיקת שמע */}
        {showAudioCheck && <ButtonCheckAudio hintClassName={tone.muted} />}

        {/* פקדים נוספים (למשל כפתור לימוד קודם) */}
        {extraControls}

        {/* דוגמת פריטים */}
        <div className="mt-12">
          <h3 className={`text-2xl font-bold ${tone.heading} mb-6`}>
            {resolvedItemsTitle}
          </h3>

          {customItemsRenderer ? (
            customItemsRenderer()
          ) : (
            <div className={resolvedItemsGridClass}>
              {renderItem && resolvedItems.map((item, index) => renderItem(item, index))}
            </div>
          )}

          <p className={`${resolvedItemsDescColor} mt-4`}>
            {resolvedItemsDesc}
          </p>
        </div>
      </div>
    </div>
  );
}
