'use client';

import { useFroggerGame, W, H } from './useFroggerGame';
import { CanvasScoreBar } from '@/components/game/shared/CanvasScoreBar';
import LivesDisplay from '@/components/game/shared/LivesDisplay';
import { CanvasMenuOverlay } from '@/components/game/shared/CanvasMenuOverlay';
import CanvasGameOverOverlay from '@/components/game/shared/CanvasGameOverOverlay';
import { CanvasDPadControls } from '@/components/game/shared/CanvasDPadControls';
import CanvasGameShell from '@/components/game/canvas/CanvasGameShell';

export default function FroggerGame() {
  const { canvasRef, startGame, moveFrog, handleTouchStart, handleTouchEnd, phase, score, lives, level, best } = useFroggerGame();

  return (
    <CanvasGameShell
      canvasRef={canvasRef} width={W} height={H}
      className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-2 select-none"
      canvasClassName="rounded-2xl shadow-2xl border-2 border-gray-700"
      canvasStyle={{ maxHeight: '70vh', maxWidth: '100%', width: 'auto' }}
      canvasProps={{ onTouchStart: handleTouchStart, onTouchEnd: handleTouchEnd }}
      hud={phase === 'playing' && (
        <CanvasScoreBar
          stats={[
            { value: score, label: "ניקוד", valueClass: "text-xl font-black text-green-300", labelClass: "text-xs text-green-600" },
            { value: level, label: "שלב", valueClass: "text-xl font-black text-yellow-300", labelClass: "text-xs text-yellow-500" },
            { value: <LivesDisplay lives={lives} size="text-xl" /> },
          ]}
        />
      )}
      overlays={<>
        {phase === 'menu' && (
          <CanvasMenuOverlay
            emoji="🐸" title="צפרדע חוצה"
            description={<>עזור לצפרדע לחצות את הכביש!<br />הימנע מהרכבים — הגע לדגלים 🏁</>}
            onStart={startGame}
            backdropClass="rounded-2xl bg-black/75"
            titleColor="text-gray-700" startLabel="🐸 התחל!"
            buttonClass="bg-green-600 hover:bg-green-700"
          />
        )}
        {phase === 'dead' && (
          <CanvasGameOverOverlay
            emoji="😵"
            title="נגמרו החיים!"
            score={score}
            scoreBgClass="bg-green-50"
            scoreTextClass="text-green-600"
            scoreLabelClass="text-green-700"
            best={best}
            buttonClass="bg-green-700"
            onRestart={startGame}
            backdropClass="bg-black/75"
          />
        )}
      </>}
      controls={phase === 'playing' && (
        <CanvasDPadControls
          onUp={() => moveFrog(0, -1)} onDown={() => moveFrog(0, 1)}
          onLeft={() => moveFrog(-1, 0)} onRight={() => moveFrog(1, 0)}
        />
      )}
    />
  );
}
