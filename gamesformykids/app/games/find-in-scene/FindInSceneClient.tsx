'use client';
import { useFindInScene } from './useFindInScene';
import SceneCanvas from './components/SceneCanvas';
import GameResultCard from '@/components/game/shared/GameResultCard';
import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';

export default function FindInSceneClient() {
  const {
    phase, scene, scenes, prompt, targetIds, foundIds, wrongId,
    timeLeft, score,
    handleStart, handleTap, resetGame,
  } = useFindInScene();

  if (phase === 'menu') {
    return (
      <MenuScreen
        emoji="🔍"
        title="מצא בסצנה"
        description="האזן לרמז, מצא את החפצים הנסתרים בתוך 60 שניות!"
        gradientClass="from-teal-50 to-sky-100"
        titleColor="text-teal-800 dark:text-teal-300"
      >
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400 mb-3">בחר מיקום:</p>
        <MenuOptions
          items={scenes}
          onSelect={(s) => handleStart(s.id)}
          getKey={(s) => s.id}
          className="flex flex-col gap-3"
          itemClassName="w-full bg-gradient-to-r from-teal-700 to-sky-700 hover:from-teal-800 hover:to-sky-800 text-white font-bold text-lg rounded-2xl py-4 px-6 flex items-center gap-3 transition active:scale-95 shadow-md"
          renderItem={(s) => (
            <>
              <span className="text-3xl">{s.emoji}</span>
              <span>{s.title}</span>
            </>
          )}
        />
      </MenuScreen>
    );
  }

  if (phase === 'result') {
    const won = foundIds.size >= targetIds.size;
    return (
      <GameResultCard
        emoji={won ? '🎉' : '⏰'}
        title={won ? 'מצאת את כולם!' : 'נגמר הזמן!'}
        gradientClass="from-teal-50 to-sky-100"
        buttonClass="from-teal-600 to-sky-700"
        onRestart={resetGame}
        restartLabel="משחק נוסף"
        score={score}
        gameType="find-in-scene"
        scorePercent={Math.round((foundIds.size / targetIds.size) * 100)}
      >
        <div className="flex flex-col items-center gap-2" dir="rtl">
          <p className="text-gray-600 text-center">{prompt.text}</p>
          <p className="text-gray-500 text-sm">
            מצאת {foundIds.size} מתוך {targetIds.size} חפצים
          </p>
          {score > 0 && <p className="text-teal-600 font-bold">ניקוד: {score} 🏆</p>}
        </div>
      </GameResultCard>
    );
  }

  // playing
  const remaining = targetIds.size - foundIds.size;
  const timerColor = timeLeft <= 10 ? 'text-red-400' : timeLeft <= 20 ? 'text-amber-300' : 'text-white';

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-800 to-teal-700 flex flex-col items-center justify-center p-3 gap-3" dir="rtl">
      {/* Header bar */}
      <div className="flex items-center justify-between w-full max-w-2xl">
        <button onClick={resetGame} className="text-white/70 hover:text-white text-sm font-bold px-3 py-1.5 rounded-xl bg-white/10">
          → חזור
        </button>
        <div className={`font-extrabold text-2xl ${timerColor}`}>⏱ {timeLeft}</div>
        <div className="text-white font-bold text-sm">ניקוד: {score}</div>
      </div>

      {/* Prompt */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 text-center">
        <p className="text-white font-extrabold text-xl">{prompt.text}</p>
        <p className="text-white/70 text-sm">נותרו {remaining} חפצים</p>
      </div>

      {/* Scene */}
      <div className="w-full max-w-2xl">
        <SceneCanvas
          scene={scene}
          targetIds={targetIds}
          foundIds={foundIds}
          wrongId={wrongId}
          onTap={handleTap}
        />
      </div>

      {/* Found progress */}
      <div className="flex gap-2">
        {Array.from({ length: targetIds.size }, (_, i) => (
          <div
            key={i}
            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-lg transition ${
              i < foundIds.size
                ? 'border-green-400 bg-green-300'
                : 'border-white/30 bg-white/10'
            }`}
          >
            {i < foundIds.size ? '✓' : ''}
          </div>
        ))}
      </div>
    </div>
  );
}
