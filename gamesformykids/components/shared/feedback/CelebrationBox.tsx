import GenericBox from "../displays/GenericBox";
import { GAME_CONSTANTS } from "@/lib/constants";
import { getStreakBonus } from "@/hooks/shared/game-state/baseGameHelpers";
import { useAudioSettingsStore } from "@/lib/stores/audioSettingsStore";
import { useGameProgressStore } from "@/lib/stores/gameProgressStore";
import type { ComponentTypes } from "@/lib/types";
import type { GameType } from "@/lib/types/core/base";

/** Games whose challenge text is the question ("כמה כדורים יש?", "3 + 1 = ?"); the answer is the item's name. */
const NUMBER_ANSWER_GAMES: ReadonlySet<GameType> = new Set<GameType>(["math", "counting"]);

/** Shown in place of the challenge after a correct answer. */
export default function CelebrationBox({ challenge, gameType }: ComponentTypes.ChallengeBoxProps) {
  const showNikud = useAudioSettingsStore((s) => s.showNikud);
  const streak = useGameProgressStore((s) => s.streakCount);
  const funFact = challenge.funFact;
  const isNumberGame = NUMBER_ANSWER_GAMES.has(gameType);
  // The number games' engine gives no streak bonus.
  const bonus = isNumberGame ? 0 : getStreakBonus(streak) ?? 0;

  // A fixed sentence around the item ("מצאת את ה{itemLabel} {name}") broke on multi-word labels
  // ("את הבעל חיים ימי") and printed the question itself in the number games.
  const message = isNumberGame
    ? `התשובה היא ${challenge.name}!`
    : `נכון! ${showNikud && challenge.hebrewNikud ? challenge.hebrewNikud : challenge.hebrew}`;

  return (
    <GenericBox
      title="מעולה!"
      icon="🎉"
      variant="celebration"
      animation="bounce"
      size="large"
    >
      <p className="text-2xl text-orange-700">{message}</p>
      {/* bdi keeps "+10" from turning into "10+" in the RTL line. */}
      <div className="text-3xl mt-4"><bdi dir="ltr">+{GAME_CONSTANTS.SCORE_INCREMENT + bonus}</bdi> נקודות! ⭐</div>
      {bonus > 0 && <p className="mt-1 text-xl text-orange-800">🔥 בונוס על {streak} תשובות נכונות ברצף!</p>}
      {funFact && (
        <p className="mt-3 text-sm text-orange-800 bg-orange-50 rounded-xl px-3 py-2 leading-relaxed" dir="rtl">
          💡 {funFact}
        </p>
      )}
    </GenericBox>
  );
}
