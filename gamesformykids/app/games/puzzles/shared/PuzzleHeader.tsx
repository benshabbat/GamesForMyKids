'use client';

import { HelpCircle } from 'lucide-react';
import { usePuzzleGame } from '../usePuzzleGame';

export default function PuzzleHeader({ title, subtitle }: { title: string; subtitle: string }) {
  const { toggleHelp } = usePuzzleGame();
  return (
    <div className="text-center mb-2 sm:mb-8">
      <div className="flex flex-row justify-between items-center gap-3 sm:gap-4 mb-2 sm:mb-6">
        <div className="order-first sm:order-none">
          <h1 className="text-2xl sm:text-5xl font-bold text-purple-700 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent sm:mb-2">{title}</h1>
          <p className="text-sm sm:text-xl text-gray-600 font-medium">{subtitle}</p>
        </div>
        <button
          onClick={toggleHelp}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-3 py-2 sm:px-6 sm:py-3 rounded-xl shadow-lg hover:shadow-xl transition duration-200 text-sm sm:text-base font-medium"
        >
          <HelpCircle className="w-5 h-5" />
          <span className="hidden sm:inline">עזרה</span>
          <span className="sm:hidden">?</span>
        </button>
      </div>
    </div>
  );
}
