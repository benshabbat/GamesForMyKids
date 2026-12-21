'use client';

interface VsComputerScoreBarProps {
  playerLabel: string;
  computerLabel: string;
  isPlayerTurn: boolean;
  /** Tailwind classes for the "your turn" pill. */
  activeClass?: string;
}

/** Turn pill between the two sides' labels, shared by the games played against the computer. */
export default function VsComputerScoreBar({
  playerLabel,
  computerLabel,
  isPlayerTurn,
  activeClass = 'bg-yellow-400 text-gray-900',
}: VsComputerScoreBarProps) {
  return (
    <div className="flex justify-between items-center w-full text-white text-sm font-semibold px-1">
      <span>{playerLabel}</span>
      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
        isPlayerTurn ? activeClass : 'bg-gray-700 text-gray-300'
      }`}>
        {/* The player's label is on the right (RTL), so the arrow points right, at it. */}
        {isPlayerTurn ? '→ תורך' : 'תור המחשב...'}
      </span>
      <span>{computerLabel}</span>
    </div>
  );
}
