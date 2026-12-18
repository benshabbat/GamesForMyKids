"use client";

import type { ComponentType } from 'react';
import { useUniversalGame } from '@/hooks/shared/game-state/useUniversalGame';
import type { ComponentTypes } from '@/lib/types';
import type { GameType } from '@/lib/types/core/base';
import ChallengeBox from "./feedback/ChallengeBox";
import CelebrationBox from "./feedback/CelebrationBox";
import { MathChallengeBox, CountingChallengeBox } from "./feedback/NumberChallengeBoxes";
import GeographyChallengeBox from "./feedback/GeographyChallengeBox";

/** Games with their own challenge box; every other card game uses ChallengeBox. */
const CHALLENGE_BOX_MAP: Partial<Record<GameType, ComponentType<ComponentTypes.ChallengeBoxProps>>> = {
  math: MathChallengeBox,
  counting: CountingChallengeBox,
  'geography-flags': GeographyChallengeBox,
  'geography-capitals': GeographyChallengeBox,
  'geography-continents': GeographyChallengeBox,
};

export default function GameChallengeSection() {
  const { currentChallenge, showCelebration, gameType, config, speakItemName } = useUniversalGame();

  if (!currentChallenge) return null;

  const Box = showCelebration ? CelebrationBox : (CHALLENGE_BOX_MAP[gameType] ?? ChallengeBox);

  return (
    <div className="mb-6">
      <Box challenge={currentChallenge} config={config} gameType={gameType} speakItemName={speakItemName} />
    </div>
  );
}
