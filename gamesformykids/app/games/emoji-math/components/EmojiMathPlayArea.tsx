'use client';
import { useEmojiMathGame, getTimePerQ } from '../useEmojiMathGame';
import LivesDisplay from '@/components/game/shared/LivesDisplay';
import TimerProgressBar from '@/components/game/shared/TimerProgressBar';
import { useChoiceKeys } from '@/hooks/shared/game-controls/useChoiceKeys';
import { KeyboardHint } from '@/components/game/shared/KeyboardHint';

function renderEmojis(count: number, emoji: string) {
  return Array.from({ length: Math.min(count, 15) }, (_, i) => (
    <span key={i} className="text-2xl leading-none">{emoji}</span>
  ));
}

export default function EmojiMathPlayArea() {
  const { q, feedback, level, timeLeft, score, lives, streak, tap } =
    useEmojiMathGame();

  useChoiceKeys(q.choices, tap, !feedback);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200 flex flex-col items-center justify-center p-4 select-none">
      <div className="flex gap-5 mb-4 text-center">
        <div>
          <p className="text-2xl font-black text-orange-600">{score}</p>
          <p className="text-xs text-orange-400">ניקוד</p>
        </div>
        <div className="flex gap-1 items-center">
          <LivesDisplay lives={lives} size="text-xl" />
        </div>
        <div>
          <p className={`font-black transition ${timeLeft <= 2 ? 'text-orange-500 text-3xl scale-110' : 'text-orange-700 text-2xl'}`}>{timeLeft}</p>
          <p className="text-xs text-orange-400">שניות</p>
        </div>
        {streak >= 2 && (
          <div>
            <p className="text-2xl font-black text-yellow-500">🔥{streak}</p>
            <p className="text-xs text-yellow-400">רצף</p>
          </div>
        )}
      </div>

      <div className={`w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl mb-5 transition duration-200 ${
        feedback === 'correct' ? 'ring-4 ring-green-400 bg-green-50' :
        feedback === 'wrong' ? 'ring-4 ring-amber-400 bg-amber-50' : ''
      }`}>
        <p className="text-center text-gray-600 text-xs mb-3">רמה {level}</p>
        <div className="flex flex-wrap gap-1 justify-center mb-3 min-h-12 p-2 bg-orange-50 rounded-2xl">
          {renderEmojis(q.a, q.emojiA)}
        </div>
        <div className="text-center text-2xl font-black text-gray-700 my-2">
          {q.op === '+' ? '➕' : '➖'}
        </div>
        <div className="flex flex-wrap gap-1 justify-center mb-3 min-h-12 p-2 bg-yellow-50 rounded-2xl">
          {renderEmojis(q.b, q.emojiB)}
        </div>
        {/* LTR so "= ?" isn't mirrored to "? =" in the RTL page; after a tap the answer replaces the "?". */}
        <p dir="ltr" className={`text-center text-4xl font-black ${feedback ? 'text-green-600' : 'text-gray-700'}`}>
          = {feedback ? q.answer : '?'}
        </p>
        <TimerProgressBar
          pct={(timeLeft / getTimePerQ()) * 100}
          trackClass="mt-3 h-1.5 bg-gray-100"
          barClass="bg-gradient-to-r from-yellow-400 to-orange-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
        {q.choices.map(c => (
          <button
            key={c}
            onClick={() => tap(c)}
            disabled={!!feedback}
            className={`py-5 rounded-3xl font-black text-3xl shadow-xl border-2 active:scale-90 transition ${
              // After a tap (or a time-out) the right answer is marked, so a wrong pick shows what it should have been.
              feedback && c === q.answer
                ? 'bg-green-100 border-green-500 text-green-700'
                : 'bg-white border-orange-200 text-gray-700 hover:border-orange-400 disabled:opacity-60'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <KeyboardHint
        hints={q.choices.map((c, i) => ({ key: String(i + 1), label: String(c) }))}
      />
    </div>
  );
}
