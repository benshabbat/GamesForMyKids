"use client";

import MenuScreen from "@/components/game/shared/MenuScreen";
import { ButtonCheckAudio } from "@/components/shared";
import { ComponentTypes } from "@/lib/types";
import { useUniversalGame } from "@/hooks/shared/game-state/useUniversalGame";
import { useGameStore } from "@/lib/stores/gameStore";
import { DifficultyPicker } from "@/components/game/shared/DifficultyPicker";
import { formatGameStep } from "@/lib/utils/game/formatGameStep";
import { getStartScreenTheme } from "./startScreenTheme";
import { splitTitleEmoji } from "./titleEmoji";
import { HowToPlay } from "./HowToPlay";

type GenericStartScreenProps<T> = ComponentTypes.GenericStartScreenProps<T>;

/** Items preview inside the card: a wrapping row, since the card is narrower than the old page grid. */
const ITEMS_LAYOUT = "flex flex-wrap justify-center gap-3";

/**
 * Start screen of the picture-card games, in the shared card display (MenuScreen):
 * the game emoji, title and description, then how to play, difficulty, the start button,
 * the audio check, the game's extra controls and a fold-out preview of its items.
 * Without props it reads everything from useUniversalGame.
 *
 * The page, button and title colours come from the start button hues (`buttonFromColor` /
 * `buttonToColor`, else the config's `colors.button`). The props that coloured text drawn on the
 * old full-page background (`textColorHeader`, `textColorSubHeader`, `itemsDescriptionColor`,
 * `backgroundStyle`, `gameStepsBgClass`) have nothing to colour in the card and are ignored.
 */
export default function GenericStartScreen<T>({
  title,
  subTitle,
  subtitle,
  gameSteps,
  items,
  customOnStart,
  buttonFromColor,
  buttonToColor,
  itemsTitle,
  itemsDescription,
  itemsGridClass,
  renderItem,
  customItemsRenderer,
  showAudioCheck = true,
  extraControls,
}: GenericStartScreenProps<T>) {
  const { config, items: hookItems, startGame, gameType } = useUniversalGame();
  const prevBest = useGameStore((s) => s.highScores[gameType ?? ""] ?? 0);

  const heading = splitTitleEmoji(title ?? config?.title ?? "");
  const theme = getStartScreenTheme(
    buttonFromColor ?? config?.colors?.button?.from,
    buttonToColor ?? config?.colors?.button?.to,
  );
  const steps = (gameSteps ?? config?.steps ?? []).map((step) => ({ icon: step.icon, text: formatGameStep(step) }));
  const resolvedItems = (items ?? hookItems) as T[];
  const resolvedItemsTitle = itemsTitle ?? config?.itemsTitle;
  const resolvedItemsDesc = itemsDescription ?? config?.itemsDescription;
  const hasItems = resolvedItems.length > 0 && Boolean(renderItem || customItemsRenderer);

  return (
    <MenuScreen
      gradientClass={theme.gradientClass}
      emoji={heading.emoji}
      title={heading.text}
      titleColor={theme.accentClass}
      description={subTitle ?? subtitle ?? config?.subTitle ?? ""}
      best={prevBest}
      onStart={customOnStart ?? startGame}
      startLabel="🎮 בואו נתחיל לשחק!"
      buttonClass={theme.buttonClass}
      footer={
        <>
          {showAudioCheck && (
            <div className="mt-4">
              <ButtonCheckAudio hintClassName="text-gray-500 dark:text-gray-400" />
            </div>
          )}
          {extraControls}
          {hasItems && (
            <details className="group mt-4 rounded-2xl border border-gray-200 dark:border-gray-700 text-right">
              <summary className="flex items-center justify-between gap-2 px-4 py-3 min-h-11 cursor-pointer select-none list-none font-bold text-gray-700 dark:text-gray-200 [&::-webkit-details-marker]:hidden">
                <span>{resolvedItemsTitle || "הפריטים במשחק"}</span>
                <span aria-hidden="true" className="text-gray-400 transition-transform group-open:rotate-180">▾</span>
              </summary>
              <div className="px-3 pb-4">
                {customItemsRenderer ? (
                  customItemsRenderer()
                ) : (
                  <div className={itemsGridClass ?? ITEMS_LAYOUT}>
                    {resolvedItems.map((item, index) => renderItem?.(item, index))}
                  </div>
                )}
                {resolvedItemsDesc && (
                  <p className="mt-3 text-sm text-center text-gray-500 dark:text-gray-400">{resolvedItemsDesc}</p>
                )}
              </div>
            </details>
          )}
        </>
      }
    >
      <HowToPlay steps={steps} className={theme.cellClass} />
      <DifficultyPicker />
    </MenuScreen>
  );
}
