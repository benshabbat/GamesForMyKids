'use client';

import Image from 'next/image';
import { usePuzzleGame } from '../usePuzzleGame';

/**
 * The finished picture, for the child to compare against while solving. Custom mode keeps the
 * uploaded image in the store; simple mode only has the chosen puzzle's image URL.
 * `compact` is a small strip for phones, shown right above the board.
 */
export default function ReferenceImage({ compact = false }: { compact?: boolean }) {
  const { image, selectedPuzzle } = usePuzzleGame();
  const src = image?.src ?? selectedPuzzle?.imageUrl;
  if (!src) return null;

  if (compact) {
    return (
      <div className="flex items-center justify-center gap-3 mb-1 sm:mb-3">
        <div className="relative w-12 h-12 sm:w-20 sm:h-20 rounded-xl overflow-hidden shadow-md border-2 border-white shrink-0">
          <Image src={src} alt="תמונת עזר לפאזל" fill className="object-cover" sizes="80px" />
        </div>
        <p className="text-sm font-bold text-purple-700">🖼️ ככה זה צריך להיראות</p>
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-xl p-4 lg:p-6">
      <h3 className="text-lg lg:text-xl font-bold text-purple-700 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-3 lg:mb-4 text-center">
        🖼️ תמונת עזר
      </h3>
      <div className="aspect-square relative rounded-xl overflow-hidden max-w-48 mx-auto lg:max-w-none shadow-lg">
        <Image
          src={src}
          alt="תמונת עזר לפאזל"
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 1024px) 192px, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
      </div>
      <p className="text-xs lg:text-sm text-gray-600 text-center mt-2 lg:mt-3 font-medium">
        💡 התמונה המלאה לעזרה בבניית הפאזל
      </p>
    </div>
  );
}
