'use client';

import { useMeteorDodgeGame, W, H } from './useMeteorDodgeGame';
import { CanvasScoreBar } from '@/components/game/shared/CanvasScoreBar';
import { CanvasMenuOverlay } from '@/components/game/shared/CanvasMenuOverlay';
import CanvasGameOverOverlay from '@/components/game/shared/CanvasGameOverOverlay';
import { CanvasLRControls } from '@/components/game/shared/CanvasLRControls';
import CanvasGameShell from '@/components/game/canvas/CanvasGameShell';

export default function MeteorDodgeGame() {
  const { canvasRef, startGame, handleMouseMove, handleTouchMove, handleCanvasClick, handleTouchStart, steering, phase, score, best } = useMeteorDodgeGame();

  return (
    <CanvasGameShell
      canvasRef={canvasRef} width={W} height={H}
      className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-2 select-none"
      canvasClassName="rounded-3xl shadow-2xl border-4 border-slate-700 cursor-none"
      canvasStyle={{ maxHeight: '85vh', width: 'auto' }}
      canvasProps={{ onMouseMove: handleMouseMove, onTouchMove: handleTouchMove, onClick: handleCanvasClick, onTouchStart: handleTouchStart }}
      hud={phase === 'playing' && (
        <CanvasScoreBar
          stats={[
            { value: score, label: "ניקוד", valueClass: "text-2xl font-black text-yellow-300", labelClass: "text-xs text-yellow-500" },
            { value: best,  label: "שיא",   valueClass: "text-2xl font-black text-gray-400",   labelClass: "text-xs text-gray-400" },
          ]}
          className="text-white"
        />
      )}
      overlays={<>
        {phase === 'menu' && (
          <CanvasMenuOverlay
            emoji="☄️" title="התחמק ממטאורים"
            description={<>הזז את הספינה 🚀 והימנע ממטאורים<br />אסוף כוכבים ⭐ לנקודות בונוס!</>}
            best={best} onStart={startGame}
            backdropClass="rounded-3xl bg-black/70"
            titleColor="text-slate-700"
            buttonClass="bg-gradient-to-l from-violet-600 to-purple-700 shadow-lg hover:opacity-90"
          />
        )}
        {phase === 'dead' && (
          <CanvasGameOverOverlay
            emoji="💥"
            title="נפגעת!"
            score={score}
            scoreBgClass="bg-violet-50"
            scoreTextClass="text-violet-600"
            scoreLabelClass="text-violet-700"
            best={best}
            buttonClass="bg-gradient-to-l from-violet-600 to-purple-700"
            onRestart={startGame}
            backdropClass="bg-black/70"
          />
        )}
      </>}
      controls={phase === 'playing' && <CanvasLRControls onLeft={steering.pressLeft} onLeftRelease={steering.releaseLeft} onRight={steering.pressRight} onRightRelease={steering.releaseRight} buttonClass="bg-violet-700/80 text-white rounded-xl px-8 py-3 text-xl font-bold active:bg-violet-500 touch-none" />}
    />
  );
}
