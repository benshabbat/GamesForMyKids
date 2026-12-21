'use client';

import GenericStartScreen from '@/components/shared/screens/GenericStartScreen';
import { useTetrisGame } from '../hooks/useTetrisGame';
import { useTetrisState } from '../hooks/useTetrisState';
import GameBoard from './GameBoard';
import { MobileInfoPanel, DesktopInfoPanel } from './InfoPanels';
import TouchControls from './TouchControls';
import AnimatedBackground from './AnimatedBackground';
import LoadingScreen from '@/components/layout/LoadingScreen';

function TetrisGame(){
  'use no memo'; // opt-out of React Compiler — known memoization freeze on displayBoard

  // רישום side-effects (game loop, מקלדת, טעינה)
  useTetrisGame();

  const { phase, startNewGame, getBoardWithCurrentPiece } = useTetrisState();

  // Computed directly — React Compiler is opted out via 'use no memo' above
  const displayBoard = getBoardWithCurrentPiece();

  if (phase === 'loading') {
    return <LoadingScreen />;
  }

  if (phase === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700">
        <GenericStartScreen
          title="🧩 טטריס לילדים 🧩"
          subTitle="המשחק הכי כיפי בעולם!"
          gameSteps={[
            { icon: "⬇️", title: "חלקים נופלים", description: "חלקים נופלים מלמעלה" },
            { icon: "🔄", title: "סיבוב חלקים", description: "סובב חלקים בחץ למעלה או רווח, או בכפתור הסיבוב / הקשה על הלוח" },
            { icon: "➡️", title: "הזזה", description: "הזז ימינה ושמאלה בחיצי המקלדת, בכפתורי החצים או בהחלקה על הלוח" },
            { icon: "⚡", title: "ניקוי שורות", description: "מלא שורות כדי לנקות אותן" },
            { icon: "🏆", title: "ניקוד גבוה", description: "השג ניקוד גבוה!" }
          ]}
          gameStepsBgClass="bg-white/20"
          items={[]}
          customOnStart={startNewGame}
          buttonFromColor="amber"
          buttonToColor="orange"
          backgroundStyle="bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700"
          itemsTitle="איך משחקים:"
          itemsDescription="למד את החוקים והתחל לשחק!"
          itemsDescriptionColor="text-blue-100"
          itemsGridClass="grid-cols-1"
          textColorHeader="text-yellow-300"
          textColorSubHeader="text-white/90"
          customItemsRenderer={() => <div></div>}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-800 relative overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 flex flex-col items-center p-2 pt-2 lg:p-4 lg:pt-20">
        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 w-full max-w-6xl">
          {/* Left Info Panel */}
          <div className="col-span-3">
            <DesktopInfoPanel />
          </div>

          {/* Game Board - Center */}
          <div className="col-span-6 flex justify-center">
            <GameBoard displayBoard={displayBoard} />
          </div>

          {/* Right Controls Panel */}
          <div className="col-span-3">
            <TouchControls isDesktop={true} />
          </div>
        </div>

        {/* Mobile Layout */}
        {/* No extra side padding (the wrapper already has p-4) and 20px cells below 360px:
            the 24px-cell board is ~302px wide and did not fit a 320px phone. */}
        <div className="lg:hidden flex flex-col items-center w-full max-w-sm">
          {/* Mobile Info Panel */}
          <MobileInfoPanel />

          {/* Game Board */}
          <div className="my-2">
            <GameBoard displayBoard={displayBoard} />
          </div>

          {/* Touch Controls */}
          <TouchControls isDesktop={false} />
        </div>
      </div>
    </div>
  );
};

export default TetrisGame;
