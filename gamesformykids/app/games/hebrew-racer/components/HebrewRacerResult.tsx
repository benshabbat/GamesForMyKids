export default function HebrewRacerResult({
  score, checkpoint, won, onRestart,
}: {
  score: number; checkpoint: number; won: boolean; onRestart: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-sky-300 to-sky-100 p-6" dir="rtl">
      <div className="text-7xl mb-4">{won ? '🏆' : '💥'}</div>
      <h2 className="text-3xl font-black text-sky-800 mb-2 text-center">
        {won ? 'ניצחת! כל המכשולים נצלחו!' : 'המרוץ נגמר'}
      </h2>
      <p className="text-sky-600 text-xl font-bold mb-1">ניקוד: {score}</p>
      <p className="text-sky-500 mb-8">צלחת {checkpoint} מכשולים</p>
      <button
        onClick={onRestart}
        className="bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-black text-xl px-10 py-4 rounded-2xl shadow-lg transition-all"
      >
        שחק שוב! 🔄
      </button>
    </div>
  );
}
