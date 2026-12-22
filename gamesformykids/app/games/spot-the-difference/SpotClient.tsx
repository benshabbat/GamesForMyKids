'use client';
import { useSpotGame } from './useSpotGame';
import { SCENES, TIMER_START, DIFF_POINTS } from './data';
import MenuScreen, { MenuRules } from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const GRADIENT = 'from-purple-50 to-pink-100';
const BUTTON = 'from-purple-600 to-pink-600';

export default function SpotClient() {
  const {
    phase, sceneIdx, found, timeLeft, score, wrongIdx, shakePanel,
    setPhase, startGame, startScene, handleTap, stopTimer, scene,
  } = useSpotGame();

  const diffCount = scene.diffs.length;

  if (phase === 'menu') {
    return (
      <MenuScreen
        emoji="🔍"
        title="מצא את ההבדל"
        description={`מצא ${diffCount} הבדלים בין שתי התמונות!`}
        titleColor="text-purple-900 dark:text-purple-200"
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        startLabel="התחל! 🔍"
        onStart={startGame}
      >
        <div className="grid grid-cols-5 gap-1 mb-4">
          {SCENES.map(s => (
            <div key={s.name} className="text-center">
              <div className="text-3xl">{s.emoji}</div>
              <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">{s.name}</p>
            </div>
          ))}
        </div>
        <MenuRules
          accentClass="bg-purple-50"
          items={[
            '👀 שתי תמונות זהות כמעט',
            `🔍 מצא ${diffCount} הבדלים`,
            `⏱️ ${TIMER_START} שניות לכל שלב`,
            `⭐ ${DIFF_POINTS} נקודות לכל הבדל`,
          ]}
        />
      </MenuScreen>
    );
  }

  if (phase === 'result') {
    const foundAll = found.size >= diffCount;
    const stars = foundAll ? 3 : found.size >= 3 ? 2 : 1;
    return (
      <GameResultCard
        emoji={foundAll ? '🏆' : found.size >= 3 ? '🥈' : '🥉'}
        title={foundAll ? 'מדהים!' : 'כל הכבוד!'}
        subtitle={`מצאת ${found.size} מתוך ${diffCount} הבדלים`}
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        score={score}
        stats={[{ value: score, label: 'נקודות', bgClass: 'bg-yellow-50', textClass: 'text-yellow-600', labelClass: 'text-yellow-700', countUp: true }]}
        onRestart={() => startScene((sceneIdx + 1) % SCENES.length, score)}
        restartLabel="סצנה הבאה ←"
        secondaryAction={{ label: 'תפריט', onClick: () => { stopTimer(); setPhase('menu'); } }}
      >
        <div className="flex justify-center gap-1 text-3xl mb-4">
          {Array.from({ length: 3 }, (_, i) => <span key={i}>{i < stars ? '⭐' : '☆'}</span>)}
        </div>
      </GameResultCard>
    );
  }

  // Playing
  const itemsA = scene.items;
  const itemsB = scene.items.map((e, i) => {
    const d = scene.diffs.find(d => d.index === i);
    return d ? d.altEmoji : e;
  });

  const timerColor = timeLeft <= 15 ? 'text-red-500' : timeLeft <= 30 ? 'text-orange-500' : 'text-green-600';

  const renderPanel = (items: string[], panel: 'A' | 'B') => (
    <div
      className={`bg-white/80 rounded-2xl p-2 shadow-md sm:flex-1 transition-colors ${shakePanel ? 'motion-safe:animate-pulse' : ''}`}
    >
      <p className="text-center text-xs text-gray-500 font-bold sm:mb-1">תמונה {panel === 'A' ? 'א' : 'ב'}</p>
      <div
        className="grid gap-0.5 content-start"
        style={{ gridTemplateColumns: `repeat(${scene.cols}, 1fr)` }}
      >
        {items.map((emoji, i) => {
          const isFound = scene.diffs.some(d => d.index === i) && found.has(i);
          const isWrong = wrongIdx === i;
          return (
            <button
              key={i}
              onClick={() => handleTap(i)}
              className={`
                relative aspect-square text-3xl sm:text-2xl md:text-3xl flex items-center justify-center rounded-lg transition-all
                ${isFound ? 'bg-green-300 ring-2 ring-green-500 scale-105' : ''}
                ${isWrong ? 'bg-red-200 scale-95' : ''}
                ${!isFound && !isWrong ? 'hover:bg-purple-100 active:scale-95' : ''}
              `}
            >
              {emoji}
              {isFound && <span className="absolute text-xs text-green-700">✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen flex flex-col bg-linear-to-br ${scene.bg} p-2 sm:p-3`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{scene.emoji}</span>
          <span className="font-bold text-purple-900 text-sm">{scene.name}</span>
        </div>
        <div className={`font-bold text-xl ${timerColor}`}>⏱️ {timeLeft}</div>
        <div className="bg-yellow-400 text-gray-800 font-bold px-3 py-1 rounded-full text-sm">{score}</div>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <span className="text-sm text-purple-700">הבדלים:</span>
        {scene.diffs.map((d, i) => (
          <div
            key={i}
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs transition-all ${found.has(d.index) ? 'bg-green-400 border-green-500' : 'bg-white border-gray-300'}`}
          >
            {found.has(d.index) ? '✓' : i + 1}
          </div>
        ))}
        <span className="text-sm text-purple-700 me-1">{found.size}/{diffCount}</span>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:flex-1">
        {renderPanel(itemsA, 'A')}
        {renderPanel(itemsB, 'B')}
      </div>

      <p className="text-center text-xs text-purple-600 mt-2">לחץ על ההבדל בכל אחת מהתמונות</p>
    </div>
  );
}
