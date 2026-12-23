'use client';
import { BUTTONS, type ButtonId } from '../simonStore';

interface Props {
  phase: 'showing' | 'input';
  activeColor: ButtonId | null;
  playerIdx: number;
  best: number;
  sequenceLength: number;
  onTap: (id: ButtonId) => void;
}

export default function SimonBoard({ phase, activeColor, playerIdx, best, sequenceLength, onTap }: Props) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <p className={`text-2xl font-black mb-1 ${phase === 'showing' ? 'text-yellow-300' : 'text-green-400'}`}>
          {phase === 'showing' ? '👀 זכור את הסדר...' : '👆 חזור על הסדר!'}
        </p>
        <p className="text-gray-400 text-sm">שלב {sequenceLength} · שיא: {best}</p>
        {phase === 'input' && (
          <p className="text-gray-300 text-xs mt-1">{playerIdx}/{sequenceLength}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-5">
        {BUTTONS.map(btn => (
          <button
            key={btn.id}
            onClick={() => onTap(btn.id)}
            disabled={phase === 'showing'}
            aria-label={btn.name}
            className={`w-32 h-32 rounded-3xl shadow-2xl transition duration-100 flex items-center justify-center text-white/70 text-4xl font-black ${
              activeColor === btn.id ? btn.active + ' scale-90' : btn.bg
            } ${phase === 'input' ? 'hover:brightness-110 active:scale-90 cursor-pointer' : 'cursor-default opacity-60'}`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
