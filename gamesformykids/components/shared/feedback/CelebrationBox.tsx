import GenericBox from "../displays/GenericBox";
import { useAudioSettingsStore } from "@/lib/stores/audioSettingsStore";
import type { ComponentTypes } from "@/lib/types";
import type { GameType } from "@/lib/types/core/base";

/** Games whose challenge text is the question ("כמה כדורים יש?", "3 + 1 = ?"); the answer is the item's name. */
const NUMBER_ANSWER_GAMES: ReadonlySet<GameType> = new Set<GameType>(["math", "counting"]);

/** Shown in place of the challenge after a correct answer. */
export default function CelebrationBox({ challenge, gameType }: ComponentTypes.ChallengeBoxProps) {
  const showNikud = useAudioSettingsStore((s) => s.showNikud);
  const points = 10; // יכול להיות דינמי מהקונטקסט בעתיד
  const funFact = challenge.funFact;

  // A fixed sentence around the item ("מצאת את ה{itemLabel} {name}") broke on multi-word labels
  // ("את הבעל חיים ימי") and printed the question itself in the number games.
  const message = NUMBER_ANSWER_GAMES.has(gameType)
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
      <div className="text-3xl mt-4"><bdi dir="ltr">+{points}</bdi> נקודות! ⭐</div>
      {funFact && (
        <p className="mt-3 text-sm text-orange-600 bg-orange-50 rounded-xl px-3 py-2 leading-relaxed" dir="rtl">
          💡 {funFact}
        </p>
      )}
    </GenericBox>
  );
}
