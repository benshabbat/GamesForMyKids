'use client';

import { useCharityCoinGame } from './useCharityCoinGame';
import CharityGameHeader from './components/CharityGameHeader';
import CharityCoin from './components/CharityCoin';
import CharityBasket from './components/CharityBasket';
import GameControls from './components/GameControls';
import GameAreaBackground from './components/GameAreaBackground';
import TzedakahGameInstructions from './components/TzedakahGameInstructions';

const CharityCoinGame = () => {
  const { gameWidth, gameHeight, handleMouseMove, handleTouchMove, coins } = useCharityCoinGame();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-100 to-indigo-200 p-2 md:p-4">
      <div className="max-w-6xl mx-auto">

        <CharityGameHeader />
        <GameControls />

        <div className="flex justify-center">
          <div
            // box-content: gameWidth × gameHeight is the area inside the border, the same
            // coordinates the coins, the basket and the catch check use.
            className="relative box-content bg-gradient-to-b from-sky-200 via-sky-300 to-blue-400 border-8 border-white rounded-3xl overflow-hidden shadow-2xl cursor-none touch-none charity-game-area"
            style={{ width: gameWidth, height: gameHeight, touchAction: 'none' }}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onTouchStart={handleTouchMove}
          >
            <GameAreaBackground />
            {coins.map(coin => <CharityCoin key={coin.id} coin={coin} />)}
            <CharityBasket />
            <TzedakahGameInstructions />
          </div>
        </div>

      </div>
    </div>
  );
};

export default CharityCoinGame;
