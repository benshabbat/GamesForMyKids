'use client';

interface Props {
  numerator: number;
  denominator: number;
  color?: string;
}

/** A bar split into `denominator` equal parts with `numerator` of them coloured. */
export default function FractionBar({ numerator, denominator, color = '#7c3aed' }: Props) {
  return (
    // Parts share a fixed-width bar (it used to be 56px wide in total, too small to count).
    <div
      className="flex gap-1 justify-center my-2 w-full max-w-xs mx-auto"
      role="img"
      aria-label={`${numerator} חלקים צבועים מתוך ${denominator}`}
    >
      {Array.from({ length: denominator }).map((_, i) => (
        <div
          key={i}
          className="flex-1 h-12 rounded border-2 border-purple-400 transition-[background-color]"
          style={{ backgroundColor: i < numerator ? color : '#f3f4f6' }}
        />
      ))}
    </div>
  );
}
