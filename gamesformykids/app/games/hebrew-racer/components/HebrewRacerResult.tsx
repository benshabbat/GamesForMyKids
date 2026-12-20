import GameResultCard from '@/components/game/shared/GameResultCard';

export default function HebrewRacerResult({
  score, checkpoint, won, onRestart,
}: {
  score: number; checkpoint: number; won: boolean; onRestart: () => void;
}) {
  return (
    <GameResultCard
      variant="plain"
      emoji={won ? '🏆' : '💥'}
      title={won ? 'ניצחת! כל המכשולים נצלחו!' : 'המרוץ נגמר'}
      subtitle={`ניקוד: ${score}`}
      bgClass="bg-gradient-to-b from-sky-300 to-sky-100"
      classes={{
        emoji: 'text-7xl mb-4',
        title: 'text-3xl font-black text-sky-800 mb-2 text-center',
        subtitle: 'text-sky-600 text-xl font-bold mb-1',
        actions: '',
        button: 'bg-sky-700 hover:bg-sky-800 active:scale-95 text-white font-black text-xl px-10 py-4 rounded-2xl shadow-lg transition-all',
      }}
      onRestart={onRestart}
      restartLabel="שחק שוב! 🔄"
    >
      <p className="text-sky-500 mb-8">צלחת {checkpoint} מכשולים</p>
    </GameResultCard>
  );
}
