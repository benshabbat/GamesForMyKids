import { DICE_COUNTS } from '../diceData';

interface DiceCountSelectorProps {
  count: number;
  disabled: boolean;
  onSelect: (n: number) => void;
}

export default function DiceCountSelector({ count, disabled, onSelect }: DiceCountSelectorProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 bg-white/20 rounded-2xl px-4 py-3">
      <span className="text-white font-bold">מספר קוביות:</span>
      {DICE_COUNTS.map((n) => (
        <button
          key={n}
          onClick={() => onSelect(n)}
          disabled={disabled}
          className={`w-10 h-10 rounded-xl font-black text-lg transition-[transform,background-color] active:scale-95 disabled:opacity-50 ${
            count === n ? 'bg-white text-pink-600 shadow-md' : 'bg-white/20 text-white hover:bg-white/30'
          }`}
        >
          {n}
        </button>
      ))}
    </div>
  );
}
