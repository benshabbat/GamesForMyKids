import { printCertificate } from '@/lib/utils/game/printCertificate';
import type { ResultStat } from './GameResultCard';

interface ScoreCellOptions {
  label?: string | undefined;
  bgClass?: string | undefined;
  textClass?: string | undefined;
  labelClass?: string | undefined;
  /** Unit after both numbers, e.g. "m". */
  suffix?: string;
  /** Count a numeric score up (no suffix then). */
  countUp?: boolean;
}

/** Score + best ("שיא") cells of the score-chasing games. */
export function scoreBestStats(
  score: number | string,
  best: number | string,
  {
    label = 'ניקוד',
    bgClass = 'bg-gray-50',
    textClass = 'text-gray-700',
    labelClass = 'text-gray-600',
    suffix = '',
    countUp = false,
  }: ScoreCellOptions = {},
): ResultStat[] {
  return [
    { value: countUp ? score : `${score}${suffix}`, label, bgClass, textClass, labelClass, countUp },
    { value: `${best}${suffix}`, label: 'שיא', bgClass: 'bg-yellow-50', textClass: 'text-yellow-700', labelClass: 'text-yellow-800' },
  ];
}

export function CertificateButton({ emoji, title, scorePercent }: { emoji: string; title: string; scorePercent: number }) {
  return (
    <button
      onClick={() => printCertificate({ emoji, title, scorePercent })}
      className="mt-3 w-full py-2.5 rounded-2xl border-2 border-amber-300 text-amber-700 font-semibold text-sm hover:bg-amber-50 active:scale-95 transition-[transform,background-color]"
    >
      🖨️ הדפס תעודה
    </button>
  );
}
