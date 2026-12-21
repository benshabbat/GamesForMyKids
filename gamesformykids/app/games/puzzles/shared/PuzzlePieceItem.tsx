'use client';

import Image from 'next/image';
import { usePuzzleGame } from '../usePuzzleGame';
import type { PuzzlePiece } from '@/app/games/puzzles/utils/puzzleUtils';

export default function PuzzlePieceItem({ piece }: { piece: PuzzlePiece }) {
  const { handleDragStart, handleTouchStart, handleTouchMove, handleTouchEnd } = usePuzzleGame();
  return (
    <div
      className="cursor-grab active:cursor-grabbing hover:scale-105 transition-transform duration-200 rounded-lg overflow-hidden shadow-md hover:shadow-lg touch-none min-w-14 min-h-14 sm:min-w-[80px] sm:min-h-[80px]"
      draggable
      onDragStart={(e) => handleDragStart(e, piece)}
      onTouchStart={(e) => handleTouchStart(e, piece)}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      title="גררו את החלק למקום שלו בלוח"
      style={{ touchAction: 'none', userSelect: 'none', WebkitUserSelect: 'none', WebkitTouchCallout: 'none', WebkitTapHighlightColor: 'transparent' }}
    >
      <Image
        src={piece.canvas.toDataURL()}
        alt={`Puzzle piece ${piece.id}`}
        width={80}
        height={80}
        className="w-14 h-14 sm:w-20 sm:h-20 object-cover border-2 border-gray-300 hover:border-blue-400 transition duration-200 hover:shadow-lg hover:scale-110"
        unoptimized
      />
    </div>
  );
}
