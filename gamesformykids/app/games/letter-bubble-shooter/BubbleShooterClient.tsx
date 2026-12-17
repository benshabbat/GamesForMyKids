'use client';
import { useBubbleShooterGame } from './useBubbleShooterGame';
import { ArcadeMenuPanel, ArcadeResultPanel, type ArcadeTheme } from '@/components/game/shared/ArcadeResultPanel';

const THEME: ArcadeTheme = {
  bgClass: 'bg-linear-to-br from-slate-900 to-indigo-950',
  mutedClass: 'text-indigo-300',
  buttonClass: 'bg-indigo-600 hover:bg-indigo-500 text-white',
};

export default function BubbleShooterClient() {
  const {
    phase, score, won, LETTERS, COLORS,
    canvasRef, startGame,
    handlePointerDown, handlePointerMove, handlePointerUp, handlePointerCancel,
  } = useBubbleShooterGame();

  if (phase === 'menu') {
    return (
      <ArcadeMenuPanel
        theme={THEME}
        emoji="🟣"
        title="ירי אותיות"
        subtitle="ירה בועות אל עמודות של 3 אותיות זהות!"
        startLabel="🎮 התחל!"
        onStart={startGame}
      >
        <div className="flex gap-6 mb-8 flex-wrap justify-center">
          {LETTERS.map(l => (
            <div key={l} className="w-12 h-12 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg"
              style={{ background: COLORS[l] }}>{l}</div>
          ))}
        </div>
      </ArcadeMenuPanel>
    );
  }

  if (phase === 'result') {
    return (
      <ArcadeResultPanel
        theme={THEME}
        medal={won ? '🥇' : '💥'}
        title={won ? 'ניצחת!' : 'ניסיון טוב!'}
        stats={[{ value: score, label: 'ניקוד' }]}
        onRestart={startGame}
      />
    );
  }

  // playing
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center" dir="rtl">
      <div className="w-full max-w-md flex justify-between items-center px-4 py-3">
        <span className="text-white font-bold text-lg">⭐ {score}</span>
        <span className="text-indigo-300 text-sm">גע וכוון, שחרר כדי לירות</span>
      </div>
      <div className="relative w-full max-w-md flex-1 min-h-130">
        <canvas
          role="img"
          aria-label="לוח משחק יורה הבועות"
          ref={canvasRef}
          className="w-full h-full touch-none cursor-crosshair"
          style={{ display: 'block' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        />
      </div>
    </div>
  );
}
