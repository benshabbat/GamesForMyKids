import { DICE_KEYS, DICE_TYPES, type DiceType } from '../diceData';

interface DiceTypeTabsProps {
  activeType: DiceType;
  disabled: boolean;
  onSelect: (type: DiceType) => void;
}

export default function DiceTypeTabs({ activeType, disabled, onSelect }: DiceTypeTabsProps) {
  return (
    <div className="flex gap-2 flex-wrap justify-center">
      {DICE_KEYS.map((key) => (
        <button
          key={key}
          onClick={() => onSelect(key)}
          disabled={disabled}
          className={`px-4 py-2 rounded-2xl font-bold text-sm transition-[transform,background-color] active:scale-95 disabled:opacity-50 ${
            activeType === key
              ? 'bg-white text-pink-600 shadow-lg'
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
        >
          {DICE_TYPES[key].emoji} {DICE_TYPES[key].label}
        </button>
      ))}
    </div>
  );
}
