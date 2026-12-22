'use client';
import { useKidsSongsStore } from './kidsSongsStore';
import SongPicker from './components/SongPicker';
import LyricsDisplay from './components/LyricsDisplay';
import SongQuiz from './components/SongQuiz';
import GameResultCard from '@/components/game/shared/GameResultCard';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';

export default function KidsSongsClient() {
  const {
    phase,
    currentSong,
    currentQuestionIdx,
    score,
    selectSong,
    startQuiz,
    answerQuestion,
    nextQuestion,
    resetGame,
  } = useKidsSongsStore();

  // Song + quiz is one game: save once when its result shows, with the score the card shows.
  const { saveGameResultRef } = useGameCompletion('kids-songs');
  usePhaseGameCompletion(
    phase === 'lyrics' || phase === 'quiz' ? 'playing' : phase,
    saveGameResultRef,
    () => ({ score, level: 1 }),
    ['result'],
  );

  if (phase === 'menu' || !currentSong) {
    return <SongPicker onSelect={selectSong} />;
  }

  if (phase === 'lyrics') {
    return (
      <LyricsDisplay
        key={currentSong.id}
        song={currentSong}
        onFinish={startQuiz}
        onBack={resetGame}
      />
    );
  }

  if (phase === 'quiz') {
    return (
      <SongQuiz
        key={currentQuestionIdx}
        song={currentSong}
        question={currentSong.questions[currentQuestionIdx as 0 | 1]}
        questionNum={currentQuestionIdx + 1}
        onAnswer={(idx) => {
          answerQuestion(idx);
          nextQuestion();
        }}
      />
    );
  }

  return (
    <GameResultCard
      emoji={currentSong.emoji}
      title={`${currentSong.title} — סיימת!`}
      gradientClass="from-purple-100 to-pink-100"
      buttonClass="from-purple-600 to-pink-600"
      onRestart={resetGame}
      restartLabel="שיר נוסף"
      score={score}
      scorePercent={(score / 2) * 100}
    >
      <p className="text-center text-purple-700 dark:text-purple-300 font-medium">
        ענית נכון על {score} מתוך 2 שאלות
      </p>
    </GameResultCard>
  );
}
