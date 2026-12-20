'use client';

import { useAdaptiveDifficulty } from '@/hooks/shared/game-state/useAdaptiveDifficulty';

export default function AdaptiveDifficultyBanner() {
  const { banner } = useAdaptiveDifficulty();

  if (!banner) return null;

  return (
    // Sits just under the speed-round timer bar (fixed at top-16/md:top-20) so the two never overlap.
    <div
      className="fixed top-24 md:top-28 inset-x-0 z-40 flex justify-center pointer-events-none"
      role="status"
    >
      <div
        className={`
          px-5 py-2.5 rounded-full shadow-xl text-white font-bold text-sm
          motion-safe:animate-bounce
          ${banner.positive
            ? 'bg-linear-to-l from-emerald-700 to-teal-700'
            : 'bg-linear-to-l from-orange-700 to-amber-700'
          }
        `}
      >
        {banner.text}
      </div>
    </div>
  );
}
