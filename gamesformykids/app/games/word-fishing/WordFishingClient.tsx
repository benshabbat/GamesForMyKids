'use client';
import { useWordFishingGame, MAX_LIVES } from './useWordFishingGame';
import { ArcadeMenuPanel, ArcadeResultPanel, type ArcadeTheme } from '@/components/game/shared/ArcadeResultPanel';
import { medalFor, percentOf } from '@/lib/utils/arcadeMedal';
import { QuestionHudBar, QuestionStrip } from '@/components/game/shared/QuestionHud';

const THEME: ArcadeTheme = { bgClass: 'bg-linear-to-b from-blue-900 to-blue-700' };

export default function WordFishingClient() {
  const {
    phase, score, lives, question, feedback, wave, mistakes,
    totalWaves,
    canvasRef, startGame, handlePointerDown,
  } = useWordFishingGame();

  if (phase === 'menu') {
    return (
      <ArcadeMenuPanel
        theme={THEME}
        emoji="🎣"
        title="דיג מילים"
        subtitle="תפוס את הדג הנכון לפי השאלה!"
        hint="לחץ על הדג הנכון כדי לדוג אותו"
        steps={[{ emoji: '👀', label: 'קרא את השאלה' }, { emoji: '🔍', label: 'מצא את הדג' }, { emoji: '🎣', label: 'לחץ לדוג!' }]}
        startLabel="🎮 בואו נדוג!"
        onStart={startGame}
      />
    );
  }

  if (phase === 'result') {
    const pct = percentOf(score, score + mistakes);
    return (
      <ArcadeResultPanel
        theme={THEME}
        medal={medalFor(pct)}
        title="כל הכבוד, דַּיָּג!"
        subtitle={`תפסת ${score} מתוך ${totalWaves} דגים!`}
        stats={[
          { value: score, label: 'דגים שתפסת' },
          { value: `${pct}%`, label: 'דיוק', valueClass: 'text-green-400' },
        ]}
        onRestart={startGame}
      />
    );
  }

  return (
    <div className="min-h-screen bg-blue-900 flex flex-col" dir="rtl">
      <QuestionHudBar
        lives={lives}
        maxLives={MAX_LIVES}
        scoreEmoji="🎣"
        score={score}
        middle={<div className="text-sm text-blue-300">גל {wave + 1}/{totalWaves}</div>}
      />
      <QuestionStrip>{question}</QuestionStrip>
      {feedback && (
        <div className={`absolute top-32 left-1/2 -translate-x-1/2 z-20 px-5 py-2 rounded-full text-white font-bold text-lg shadow-lg whitespace-nowrap ${feedback.ok ? 'bg-green-500' : 'bg-red-500'}`}>
          {feedback.text}
        </div>
      )}
      <canvas
        role="application"
        aria-label="משחק דיג מילים — הקישו על הדג שנושא את המילה הנכונה"
        tabIndex={0}
        ref={canvasRef}
        className="flex-1 w-full touch-none cursor-pointer"
        onPointerDown={handlePointerDown}
      />
    </div>
  );
}
