import { useRef, useState } from 'react';
import GenericBox from "../displays/GenericBox";
import { useAudioSettingsStore } from '@/lib/stores/audioSettingsStore';
import type { ComponentTypes } from "@/lib/types";

const LIGHT_TEXT_CLASS = /^text-(white|[a-z]+-(50|100|200|300))$/;

/** Default card-game challenge: the word the child heard, with a replay button. */
export default function ChallengeBox({ challenge, config, speakItemName }: ComponentTypes.ChallengeBoxProps) {
  const showNikud = useAudioSettingsStore((s) => s.showNikud);

  const cooldownRef = useRef(false);
  const [speaking, setSpeaking] = useState(false);

  const title = config.challengeTitle || "איזה פריט שמעת?";
  const icon = (config.challengePicture && challenge.emoji) || config.challengeIcon || "🎯";
  // colors.header is chosen for the coloured start screen; a light one (e.g. text-white) would be
  // invisible on this light box, so fall back to the default there.
  const header = config.colors?.header;
  const iconColor = header && !LIGHT_TEXT_CLASS.test(header) ? header : "text-purple-600";
  const description = config.challengeDescription || "בחר את הפריט הנכון!";
  // A letter's "word" is the glyph on its own card (or, with nikud, its name, which starts
  // with that glyph): printed here it turned "which letter did you hear?" into matching shapes.
  const nameIsTheCard = challenge.hebrew === challenge.emoji || challenge.hebrew === challenge.digit;
  const showName = !config.challengePicture && !config.challengeIsSound && !nameIsTheCard;

  const handleSpeak = () => {
    if (cooldownRef.current) return;
    cooldownRef.current = true;
    setSpeaking(true);
    speakItemName(challenge.name);
    setTimeout(() => {
      cooldownRef.current = false;
      setSpeaking(false);
    }, 300);
  };

  return (
    <GenericBox title={title} variant="challenge" size="large">
      <div
        className={`font-bold mb-2 md:mb-4 cursor-pointer hover:scale-110 transition-transform leading-tight [overflow-wrap:anywhere] ${iconColor}`}
        // Some games use several emojis here (e.g. 🎨🌈🖍️🎪); scale with the screen so they fit a phone.
        style={{ fontSize: "clamp(2rem, 11vw, 4rem)" }}
        onClick={handleSpeak}
        aria-hidden="true"
      >
        {icon}
      </div>
      {showName && (
        <p className="text-3xl font-bold text-blue-800 mb-3 md:mb-6">
          &ldquo;{showNikud && challenge.hebrewNikud ? challenge.hebrewNikud : challenge.hebrew}&rdquo;
        </p>
      )}
      <p className="text-base md:text-xl text-gray-700 mb-3 md:mb-4">{description}</p>
      <button
        onClick={handleSpeak}
        aria-label="שמע שוב"
        className={`inline-flex items-center gap-2 px-4 py-3 min-h-11 rounded-xl font-bold text-base transition-[transform,background-color] duration-150 select-none
          bg-blue-100 hover:bg-blue-200 text-blue-700 border-2 border-blue-300
          ${speaking ? 'scale-90 bg-blue-300' : 'active:scale-90'}`}
      >
        🔊 שמע שוב
      </button>
    </GenericBox>
  );
}
