'use client';
import { useHebrewRacerGame } from '../useHebrewRacerGame';
import RacerHud from './RacerHud';
import RacerQuestionModal from './RacerQuestionModal';

export default function HebrewRacerScreen() {
  const {
    phase, lives, checkpoint, score,
    currentQuestion, choices, obstacleEmoji, progressPct,
    answerQuestion, replayQuestion,
  } = useHebrewRacerGame();

  const riderClass =
    phase === 'jumping'  ? '-translate-y-16 transition-transform duration-500' :
    phase === 'crashing' ? 'rotate-45 opacity-60 transition-all duration-300' :
    'transition-transform duration-300';

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-b from-sky-400 to-sky-200 select-none" dir="rtl">
      <RacerHud lives={lives} checkpoint={checkpoint} score={score} progressPct={progressPct} />

      {/* Track scene */}
      <div className="relative flex-1 overflow-hidden" style={{ minHeight: 280 }}>
        {/* Background decorations */}
        <div className="absolute top-6 left-8 text-4xl opacity-80">☁️</div>
        <div className="absolute top-12 right-16 text-3xl opacity-60">☁️</div>
        <div className="absolute top-4 left-1/2 text-2xl opacity-50">☁️</div>

        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-green-600 rounded-t-3xl" />
        <div className="absolute bottom-16 left-0 right-0 h-6 bg-gray-500" />

        {/* Rider */}
        <div
          className={`absolute text-5xl ${riderClass}`}
          style={{ bottom: '4.5rem', left: '22%' }}
        >
          🏍️
        </div>

        {/* Obstacle — shown during racing approach and question */}
        {(phase === 'racing' || phase === 'question') && (
          <div
            className={`absolute text-5xl transition-all duration-1000 ${
              phase === 'racing' ? 'translate-x-0' : ''
            }`}
            style={{
              bottom: '4.5rem',
              right: phase === 'racing' ? '10%' : '30%',
            }}
          >
            {obstacleEmoji}
          </div>
        )}

        {/* Feedback overlay (jump/crash) */}
        {(phase === 'jumping' || phase === 'crashing') && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-7xl animate-bounce">
              {phase === 'jumping' ? '✅' : '💥'}
            </div>
          </div>
        )}
      </div>

      {/* Status message below track */}
      <div className="py-3 text-center bg-sky-100/70">
        {phase === 'racing'   && <p className="text-sky-800 font-bold text-lg">מרוץ! מכשול מתקרב...</p>}
        {phase === 'jumping'  && <p className="text-green-700 font-black text-xl">🎉 {currentQuestion?.answer} — נכון!</p>}
        {phase === 'crashing' && <p className="text-red-600 font-black text-xl">💥 התשובה: {currentQuestion?.answer}</p>}
      </div>

      {(phase === 'question' || phase === 'crashing') && currentQuestion && (
        <RacerQuestionModal
          question={currentQuestion}
          choices={choices}
          onAnswer={answerQuestion}
          onReplay={replayQuestion}
          revealAnswer={phase === 'crashing'}
        />
      )}
    </div>
  );
}
