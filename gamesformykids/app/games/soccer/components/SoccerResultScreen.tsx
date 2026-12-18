'use client';

import GameResultCard from '@/components/game/shared/GameResultCard';
import { useSoccerResult } from '../hooks/useSoccerResult';
import { PitchBackground } from './SoccerShared';
import SoccerScoreDisplay from './SoccerScoreDisplay';

interface Props {
  onRestart: () => void;
}

export default function SoccerResultScreen({ onRestart }: Props) {
  const { trophy, msg } = useSoccerResult();

  return (
    <PitchBackground>
      <GameResultCard
        variant="plain"
        emoji={trophy}
        title={msg}
        classes={{
          emoji: 'text-9xl mb-4',
          title: 'text-4xl font-black text-white mb-3',
          actions: 'flex gap-4',
          button: 'px-6 py-3 bg-yellow-400 text-green-900 rounded-xl font-black shadow-lg active:scale-95',
        }}
        onRestart={onRestart}
        restartLabel="שחק שוב ⚽"
      >
        <SoccerScoreDisplay />
      </GameResultCard>
    </PitchBackground>
  );
}
