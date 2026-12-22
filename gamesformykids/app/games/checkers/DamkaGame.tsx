'use client';

import { useDamkaGame } from './useDamkaGame';
import { DamkaMenuScreen, DamkaResultScreen, DamkaBoard, DamkaScoreBar } from './components';

export default function DamkaGame() {
  // Always-mounted parent: the completion hook inside useDamkaGame must live here to observe
  // the playing -> won/lost/draw transition (the phase-scoped children unmount in that same render).
  const { phase } = useDamkaGame();

  // Menu and result are the shared full-page cards; only the board keeps the dark wood page.
  if (phase === 'menu') return <DamkaMenuScreen />;
  if (phase === 'won' || phase === 'lost' || phase === 'draw') return <DamkaResultScreen />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-900 via-amber-950 to-stone-950 flex flex-col items-center justify-center p-4 select-none">
      <div className="flex flex-col items-center gap-3 w-full max-w-sm">
        <DamkaScoreBar />
        <DamkaBoard />
      </div>
    </div>
  );
}
