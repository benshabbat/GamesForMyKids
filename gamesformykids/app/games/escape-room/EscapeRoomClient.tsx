'use client';
import { useEscapeRoom } from './useEscapeRoom';
import RoomScene from './components/RoomScene';
import PuzzleOverlay from './components/PuzzleOverlay';
import DoorCodePanel from './components/DoorCodePanel';
import { getCodeSlots } from './components/puzzleData';
import GameResultCard from '@/components/game/shared/GameResultCard';
import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';

export default function EscapeRoomClient() {
  const {
    phase, room, rooms, solvedIds, revealedDigits, activePuzzle,
    funMessage, score, hintsUsed, puzzleCount,
    handleStart, handleClickHotspot, handleAnswer, handleHint,
    dismissOverlay, resetGame,
  } = useEscapeRoom();

  if (phase === 'menu') {
    return (
      <MenuScreen
        emoji="🔐"
        title="בריחה מהחדר"
        description="פתח חפצים, פתור חידות, גלה ספרות סודיות — ופרוץ את הדלת הנעולה!"
        hint="💡 לחץ על חפצים עם נקודה צהובה כדי לחשוף חידות"
        gradientClass="from-purple-50 to-indigo-100"
        titleColor="text-purple-800 dark:text-purple-300"
      >
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400 mb-3">בחר חדר:</p>
        <MenuOptions
          items={rooms}
          onSelect={(r) => handleStart(r.id)}
          getKey={(r) => r.id}
          className="flex flex-col gap-3"
          itemClassName="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-lg rounded-2xl py-4 px-6 flex items-center gap-3 transition active:scale-95 shadow-md"
          renderItem={(r) => (
            <>
              <span className="text-3xl">{r.emoji}</span>
              <span>{r.title}</span>
            </>
          )}
        />
      </MenuScreen>
    );
  }

  // After the last puzzle, let its success overlay finish before showing the result.
  if (phase === 'result' && room && !activePuzzle) {
    return (
      <GameResultCard
        emoji="🔓"
        title={`פרצת את ${room.title}!`}
        gradientClass="from-green-50 to-emerald-100"
        buttonClass="from-purple-600 to-indigo-600"
        onRestart={resetGame}
        restartLabel="חדר נוסף"
        score={score}
        gameType="escape-room"
        scorePercent={Math.round((revealedDigits.length / puzzleCount) * 100)}
      >
        <div className="flex flex-col items-center gap-2" dir="rtl">
          <p className="text-gray-600 text-center">פתרת {puzzleCount} חידות וגילית את קוד הדלת!</p>
          <p className="text-2xl font-bold text-purple-700">קוד: {room ? getCodeSlots(room, solvedIds).join('-') : revealedDigits.join('-')}</p>
          <p className="text-gray-500 text-sm">ניקוד: {score} נקודות</p>
        </div>
      </GameResultCard>
    );
  }

  if (!room) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-indigo-900 flex flex-col items-center justify-center p-3 gap-3" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between w-full max-w-2xl">
        <button onClick={resetGame} className="text-white/70 hover:text-white text-sm font-bold px-3 py-1.5 rounded-xl bg-white/10 transition">
          → חזור
        </button>
        <h2 className="text-white font-extrabold text-xl">{room.emoji} {room.title}</h2>
        <div className="text-white/80 text-sm font-bold">ניקוד: {score}</div>
      </div>

      {/* Room */}
      <div className="w-full max-w-2xl">
        <RoomScene room={room} solvedIds={solvedIds} onClickHotspot={handleClickHotspot} />
      </div>

      {/* Door code */}
      <DoorCodePanel slots={getCodeSlots(room, solvedIds)} />

      {/* Fun message */}
      {funMessage && (
        <div
          className="bg-white/90 rounded-2xl px-5 py-3 text-gray-700 font-semibold text-sm shadow-lg max-w-sm text-center cursor-pointer"
          onClick={dismissOverlay}
        >
          💬 {funMessage}
          <p className="text-xs text-gray-400 mt-1">לחץ לסגירה</p>
        </div>
      )}

      {/* Puzzle overlay */}
      {activePuzzle && (
        <PuzzleOverlay
          hotspot={activePuzzle.hotspot}
          puzzle={activePuzzle.puzzle}
          hintsUsed={hintsUsed}
          onAnswer={handleAnswer}
          onHint={handleHint}
          onDismiss={dismissOverlay}
        />
      )}
    </div>
  );
}
