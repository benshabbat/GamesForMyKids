'use client';
import { useSnakesLadders } from './useSnakesLadders';
import GameBoard from './components/GameBoard';
import DiceRoller from './components/DiceRoller';
import QuizPopup from './components/QuizPopup';
import MenuScreen, { MENU_LOOKS, MenuOptions } from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const GRADIENT = 'from-green-100 via-yellow-50 to-orange-100';

const MODES = [
  { mode: 'solo', label: '🤖 נגד המחשב', buttonClass: 'from-green-700 to-emerald-700' },
  { mode: 'two-player', label: '👥 שני שחקנים', buttonClass: 'from-orange-600 to-orange-700' },
] as const;

export default function SnakesLaddersClient() {
  const game = useSnakesLadders();
  const {
    phase, players, currentPlayer, diceValue,
    pendingQuestion, pendingSquare, pendingSpecialType,
    winner, lastMessage,
    startGame, rollDice, answerQuestion, resetGame,
  } = game;

  if (phase === 'menu') {
    return (
      <MenuScreen
        emoji="🐍"
        title="נחשים וסולמות"
        description="הטל קוביה, התקדם בלוח וענה על שאלות מתמטיות — עלה בסולמות והימנע מהנחשים!"
        gradientClass={GRADIENT}
        titleColor="text-green-800 dark:text-green-300"
      >
        <div className="bg-green-50 dark:bg-gray-700 rounded-2xl p-4 mb-4 text-sm text-gray-800 dark:text-gray-200 text-start">
          <p className="font-bold text-green-800 dark:text-green-300 mb-2">איך משחקים?</p>
          <p>🪜 נחת על סולם ← ענה נכון ← עלה!</p>
          <p>🐍 נחת על נחש ← ענה נכון ← הישאר!</p>
        </div>
        <MenuOptions
          items={MODES}
          onSelect={(m) => startGame(m.mode)}
          getKey={(m) => m.mode}
          className="flex flex-col gap-3"
          itemClassName={(m) => `${MENU_LOOKS.card.button} ${m.buttonClass}`}
          renderItem={(m) => m.label}
        />
      </MenuScreen>
    );
  }

  if (phase === 'result') {
    const w = winner !== null ? players[winner] : null;
    return (
      <GameResultCard
        emoji="🏆"
        title={w ? `${w.emoji} ${w.name} ניצח!` : 'סיום!'}
        gradientClass="from-yellow-100 to-orange-200"
        buttonClass="from-green-600 to-emerald-700"
        onRestart={resetGame}
        restartLabel="🎲 משחק חדש"
        // No confetti when the computer won.
        celebrate={!w?.isAI}
      >
        <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-4 w-full">
          {players.map((p, i) => (
            <div key={i} className="flex justify-between items-center py-1">
              <span className="font-bold text-gray-800 dark:text-gray-100">{p.emoji} {p.name}</span>
              <span className="text-gray-600 dark:text-gray-300">ריבוע {p.position}</span>
            </div>
          ))}
        </div>
      </GameResultCard>
    );
  }

  const current = players[currentPlayer];
  const isHumanTurn = !current.isAI;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-yellow-50 to-orange-100 p-2 sm:p-4">
      <div className="max-w-2xl mx-auto flex flex-col gap-3">
        {/* Header */}
        <div className="flex justify-between items-center">
          <button onClick={resetGame} className="text-xs text-gray-500 hover:text-gray-700 underline">
            חזור לתפריט
          </button>
          <div className="flex gap-4">
            {players.map((p, i) => (
              <div key={i} className={`text-sm font-bold px-2 py-1 rounded-lg ${i === currentPlayer ? 'bg-indigo-100 text-indigo-800' : 'text-gray-500'}`}>
                {p.emoji} {p.name}: {p.position}/100
              </div>
            ))}
          </div>
        </div>

        {/* Message */}
        {lastMessage && (
          <div className="bg-white rounded-xl px-4 py-2 text-center text-sm font-bold text-gray-700 shadow-sm" dir="rtl">
            {lastMessage}
          </div>
        )}

        {/* Board */}
        <GameBoard players={players} />

        {/* Controls */}
        <div className="bg-white rounded-2xl shadow p-4 flex flex-col items-center gap-3">
          <DiceRoller
            diceValue={diceValue}
            canRoll={phase === 'rolling' && isHumanTurn}
            onRoll={() => rollDice()}
            playerName={current.name}
            playerEmoji={current.emoji}
          />
        </div>
      </div>

      {/* Quiz popup */}
      {phase === 'quiz' && pendingQuestion && pendingSpecialType && (
        <QuizPopup
          question={pendingQuestion}
          square={pendingSquare}
          specialType={pendingSpecialType}
          playerName={current.name}
          playerEmoji={current.emoji}
          isAI={current.isAI}
          onAnswer={answerQuestion}
        />
      )}
    </div>
  );
}
