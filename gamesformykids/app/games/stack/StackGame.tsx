'use client';

import { useStackGame, W, H } from './useStackGame';
import { CanvasMenuOverlay } from '@/components/game/shared/CanvasMenuOverlay';
import CanvasGameOverOverlay from '@/components/game/shared/CanvasGameOverOverlay';
import StackDropButton from './components/StackDropButton';
import CanvasGameShell from '@/components/game/canvas/CanvasGameShell';

export default function StackGame() {
  const { canvasRef, startGame, drop, handleCanvasClick, phase, best, score } = useStackGame();

  return (
    <CanvasGameShell
      canvasRef={canvasRef} width={W} height={H}
      className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-2 select-none"
      canvasClassName="rounded-3xl shadow-2xl border-2 border-slate-700 cursor-pointer"
      canvasStyle={{ maxHeight: '80vh', width: 'auto' }}
      canvasProps={{ onClick: handleCanvasClick }}
      overlays={<>
        {phase === 'menu' && (
          <CanvasMenuOverlay
            emoji="🏗️" title="ערם לבנים"
            description={<>לחץ / הקש בזמן הנכון<br />ועצב מגדל גבוה!</>}
            best={best} onStart={startGame}
            backdropClass="rounded-3xl bg-black/70" cardWidth="w-60"
            titleColor="text-gray-700" startLabel="🏗️ התחל!"
            buttonClass="bg-blue-600 hover:bg-blue-500"
          />
        )}
        {phase === 'dead' && (
          <CanvasGameOverOverlay
            emoji="💔"
            title="נפל!"
            score={score}
            scoreLabel="לבנים"
            scoreBgClass="bg-blue-50"
            scoreTextClass="text-blue-600"
            scoreLabelClass="text-blue-700"
            best={best}
            buttonClass="bg-blue-600"
            onRestart={startGame}
            backdropClass="bg-black/70"
            cardClass="p-7 w-60"
          />
        )}
      </>}
      controls={phase === 'playing' && <StackDropButton onDrop={drop} />}
    />
  );
}
