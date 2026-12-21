'use client';

import PuzzleGrid from '../shared/PuzzleGrid';
import PiecesPool from '../shared/PiecesPool';
import PuzzleStats from '../shared/PuzzleStats';
import ReferenceImage from '../shared/ReferenceImage';

export default function SimpleGameArea() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 lg:gap-6">
      {/* On phones the board comes first, right above the pieces, so a dragged piece can reach it */}
      <div className="lg:col-span-1 order-2 lg:order-1">
        <PiecesPool />
        <div className="hidden lg:block mt-6">
          <ReferenceImage />
        </div>
        <PuzzleStats className="mt-6" />
      </div>
      <div className="lg:col-span-2 order-1 lg:order-2">
        <div className="lg:hidden">
          <ReferenceImage compact />
        </div>
        <PuzzleGrid />
      </div>
    </div>
  );
}
