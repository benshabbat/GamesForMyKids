'use client';

import { useFlappyBirdGame, W, H } from './useFlappyBirdGame';
import { CanvasMenuOverlay } from '@/components/game/shared/CanvasMenuOverlay';
import CanvasGameOverOverlay from '@/components/game/shared/CanvasGameOverOverlay';
import CanvasGameShell from '@/components/game/canvas/CanvasGameShell';

export default function FlappyBirdGame() {
  const { canvasRef, handleInput, phase, best, score } = useFlappyBirdGame();

  return (
    <CanvasGameShell
      canvasRef={canvasRef} width={W} height={H}
      className="min-h-screen bg-gradient-to-b from-sky-500 to-blue-700 flex flex-col items-center justify-center select-none"
      canvasClassName="rounded-3xl shadow-2xl cursor-pointer max-w-full"
      canvasStyle={{ maxHeight: '90vh', width: 'auto' }}
      // Pointer events only: touchstart + the synthesized click would flap twice per tap.
      canvasProps={{ onPointerDown: handleInput }}
      overlays={<>
        {phase === 'menu' && (
          <CanvasMenuOverlay
            emoji="🐦" title="ציפור מעופפת"
            description={<>הקש כדי לעוף!<br />עזור לציפור לעבור בין הצינורות</>}
            best={best} onStart={handleInput}
            backdropClass="rounded-3xl bg-black/35"
            emojiSize="text-6xl" titleSize="text-3xl" titleColor="text-sky-600"
            buttonClass="bg-gradient-to-l from-sky-500 to-blue-600 shadow-lg hover:opacity-90"
          />
        )}
        {phase === 'dead' && (
          <CanvasGameOverOverlay
            emoji="💥"
            title="נפלת!"
            score={score}
            scoreBgClass="bg-sky-50"
            scoreTextClass="text-sky-600"
            scoreLabelClass="text-sky-400"
            best={best}
            buttonClass="bg-gradient-to-l from-sky-500 to-blue-600"
            onRestart={handleInput}
            backdropClass="bg-black/40"
          />
        )}
      </>}
    />
  );
}
