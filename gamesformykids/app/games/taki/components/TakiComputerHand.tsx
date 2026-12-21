'use client';

import { countLabel } from '@/lib/utils/hebrewText';
import { useTakiStore } from '../takiGameStore';
import { FaceDownCard } from './TakiCardView';

export default function TakiComputerHand() {
  const computerHand = useTakiStore((s) => s.computerHand);

  return (
    <div className="flex flex-col items-center gap-1">
      <p className="text-gray-400 text-xs">🤖 מחשב — {countLabel(computerHand.length, { one: 'קלף אחד', many: 'קלפים' })}</p>
      <div className="flex flex-wrap justify-center gap-1 max-w-full">
        {computerHand.map((_, i) => (
          <FaceDownCard key={i} small />
        ))}
      </div>
    </div>
  );
}
