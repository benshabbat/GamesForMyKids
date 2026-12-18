import GenericBox from "../displays/GenericBox";
import type { ComponentTypes } from "@/lib/types";

/** Shown in place of the challenge after a correct answer. */
export default function CelebrationBox({ challenge, config }: ComponentTypes.ChallengeBoxProps) {
  const label = config.itemLabel || "פריט";
  const value = challenge.hebrew;
  const points = 10; // יכול להיות דינמי מהקונטקסט בעתיד
  const funFact = challenge.funFact;

  return (
    <GenericBox
      title="מעולה!"
      icon="🎉"
      variant="celebration"
      animation="bounce"
      size="large"
    >
      <p className="text-2xl text-orange-700">
        מצאת את ה{label} {value}!
      </p>
      <div className="text-3xl mt-4">+{points} נקודות! ⭐</div>
      {funFact && (
        <p className="mt-3 text-sm text-orange-600 bg-orange-50 rounded-xl px-3 py-2 leading-relaxed" dir="rtl">
          💡 {funFact}
        </p>
      )}
    </GenericBox>
  );
}
