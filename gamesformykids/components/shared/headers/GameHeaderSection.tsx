"use client";

import SlowSpeechButton from "../buttons/SlowSpeechButton";
import NikudToggleButton from "../buttons/NikudToggleButton";
import RealPhotoToggleButton from "../buttons/RealPhotoToggleButton";
import BilingualToggleButton from "../buttons/BilingualToggleButton";
import MusicToggleButton from "../buttons/MusicToggleButton";
import GameChallengeSection from "../GameChallengeSection";
import GameSettingsMenu, { type GameSettingsItem } from "./GameSettingsMenu";
import { useGameTypeStore } from "@/lib/stores/gameTypeStore";
import { useGameProgressStore } from "@/lib/stores/gameProgressStore";
import { useUniversalGame } from "@/hooks/shared/game-state/useUniversalGame";
import { REAL_PHOTO_CARD_MAP } from "../GameCardMap";
import { StreakBadge } from "@/components/game/shared/StreakBadge";
import { FullscreenToggle } from "@/components/game/shared/FullscreenToggle";

/**
 * Card-game play header: one compact row (score, streak, ⚙️, fullscreen) above
 * the challenge. The game name is already in the top nav, so the h1 is for
 * screen readers only; Home is in the nav too, so there's no back button here.
 * Accuracy/stats stay reachable from the button under the cards.
 */
export default function GameHeaderSection() {
  const gameType = useGameTypeStore((s) => s.currentGameType);
  const { config } = useUniversalGame();
  const score = useGameProgressStore((s) => s.score);
  const level = useGameProgressStore((s) => s.level);
  const hasRealPhotos = !!gameType && gameType in REAL_PHOTO_CARD_MAP;

  const settings: GameSettingsItem[] = [
    ...(hasRealPhotos ? [{ key: "photos", caption: "תמונות", control: <RealPhotoToggleButton /> }] : []),
    { key: "music", caption: "מוזיקה", control: <MusicToggleButton /> },
    { key: "english", caption: "אנגלית", control: <BilingualToggleButton /> },
    { key: "nikud", caption: "ניקוד", control: <NikudToggleButton /> },
    { key: "slow", caption: "דיבור איטי", control: <SlowSpeechButton /> },
  ];

  return (
    <div className="text-center mb-4 md:mb-6">
      <h1 className="sr-only">{config?.title}</h1>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 md:mb-4">
        <div
          className="flex items-center gap-3 rounded-full bg-white/90 px-4 py-2 text-base md:text-lg font-bold text-gray-800 shadow"
          role="status"
          aria-live="polite"
        >
          <span>⭐ {score ?? 0} נקודות</span>
          <span className="text-purple-700">שלב {level}</span>
        </div>
        <StreakBadge />
        <div className="flex items-center gap-2">
          <GameSettingsMenu items={settings} />
          <FullscreenToggle />
        </div>
      </div>
      <GameChallengeSection />
    </div>
  );
}
