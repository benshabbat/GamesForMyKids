'use client';
import { useDotToDot } from './useDotToDot';
import DotToDotMenu from './components/DotToDotMenu';
import DotToDotBoard from './components/DotToDotBoard';
import DotToDotPrintButton from './components/DotToDotPrintButton';
import GameResultCard from '@/components/game/shared/GameResultCard';

export default function DotToDotClient() {
  const { phase, picture, connected, selectPicture, clickDot, backToMenu, reset } = useDotToDot();

  if (phase === 'menu' || !picture) {
    return <DotToDotMenu onSelectPicture={selectPicture} />;
  }

  if (phase === 'complete') {
    return (
      <GameResultCard
        emoji={picture.emoji}
        header={
          <div className="mb-4">
            <DotToDotBoard picture={picture} connected={connected} onDotClick={clickDot} />
          </div>
        }
        title="🎉 כל הכבוד!"
        subtitle={`${picture.emoji} ${picture.title}`}
        gradientClass="from-indigo-100 to-purple-200"
        buttonClass="from-indigo-500 to-purple-600"
        onRestart={reset}
        restartLabel="🔄 שחק שוב"
        secondaryAction={{ label: '🖼️ תמונה אחרת', onClick: backToMenu }}
      >
        <div className="flex justify-center">
          <DotToDotPrintButton picture={picture} />
        </div>
      </GameResultCard>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 flex flex-col items-center p-4 gap-4" dir="rtl">
      <div className="flex items-center justify-between w-full max-w-sm pt-2">
        <button
          onClick={backToMenu}
          className="px-3 py-1.5 rounded-xl text-sm font-semibold bg-white/10 text-indigo-200 hover:bg-white/20 transition-all"
        >
          ⬅️ תפריט
        </button>
        <span className="text-white font-bold">{picture.emoji} {picture.title}</span>
        <DotToDotPrintButton picture={picture} />
      </div>

      <DotToDotBoard picture={picture} connected={connected} onDotClick={clickDot} />

      <p className="text-sm text-indigo-300">חברו את הנקודה הבאה: {connected + 1}/{picture.points.length}</p>
    </div>
  );
}
