'use client';

import { useCatchFruitGame, W, H } from './useCatchFruitGame';
import CatchFruitHUD from './components/CatchFruitHUD';
import { CanvasMenuOverlay } from '@/components/game/shared/CanvasMenuOverlay';
import CanvasGameOverOverlay from '@/components/game/shared/CanvasGameOverOverlay';
import CanvasGameShell from '@/components/game/canvas/CanvasGameShell';

export default function CatchFruitGame() {
  const { canvasRef, startGame, handleMouseMove, handleMouseDown, handleMouseUp, handleTouchMove, handleTouchStart, phase, best, score, lives } = useCatchFruitGame();

  return (
    <CanvasGameShell
      canvasRef={canvasRef} width={W} height={H}
      className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-950 flex flex-col items-center justify-center p-4 select-none"
      canvasClassName="rounded-3xl shadow-2xl cursor-grab active:cursor-grabbing border-4 border-purple-700"
      canvasStyle={{ maxHeight: '80vh', width: 'auto' }}
      canvasProps={{ onMouseDown: handleMouseDown, onMouseMove: handleMouseMove, onMouseUp: handleMouseUp, onMouseLeave: handleMouseUp, onTouchStart: handleTouchStart, onTouchMove: handleTouchMove }}
      hud={phase === 'playing' && <CatchFruitHUD />}
      overlays={<>
        {phase === 'menu' && (
          <CanvasMenuOverlay
            emoji="🧺" title="תפוס פירות!"
            description={<>הזז את הסל ותפוס פירות<br />הימנע מהפצצות 💣</>}
            best={best} onStart={startGame}
            backdropClass="rounded-3xl bg-black/50"
            titleColor="text-purple-700"
            buttonClass="bg-gradient-to-l from-purple-500 to-indigo-600 shadow-lg hover:opacity-90"
          />
        )}
        {phase === 'result' && (
          <CanvasGameOverOverlay
            emoji={lives === 0 ? '💔' : '🎉'}
            title={lives === 0 ? 'נגמרו החיים!' : 'הזמן נגמר!'}
            score={score}
            best={best}
            scoreBgClass="bg-purple-50"
            scoreTextClass="text-purple-600"
            scoreLabelClass="text-purple-700"
            buttonClass="bg-gradient-to-l from-purple-500 to-indigo-600"
            backdropClass="bg-black/50"
            onRestart={startGame}
          />
        )}
      </>}
    />
  );
}
