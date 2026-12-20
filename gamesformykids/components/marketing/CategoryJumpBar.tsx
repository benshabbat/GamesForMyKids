'use client';

import { useCallback, useEffect, useRef } from 'react';
import { GAME_CATEGORIES } from '@/lib/constants/gameCategories';
import { useHomePageStore } from '@/lib/stores';

/** How long to wait for a category section to mount (tab switch + deferred grid render). */
const SCROLL_WAIT_MS = 2000;

interface CategoryJumpBarProps {
  /** Called before jumping, to bring the games grid on screen (the home page switches to the games tab). */
  onJump?: () => void;
}

export default function CategoryJumpBar({ onJump }: CategoryJumpBarProps) {
  const showCategoriesView = useHomePageStore((s) => s.showCategoriesView);
  const frameRef = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  const handleClick = useCallback((key: string) => {
    onJump?.();
    showCategoriesView();
    // The section may not exist yet: switching tabs mounts the grid, and the home page
    // renders it in a deferred pass. Scroll as soon as it appears.
    cancelAnimationFrame(frameRef.current);
    const deadline = performance.now() + SCROLL_WAIT_MS;
    const scrollWhenReady = () => {
      const el = document.getElementById(`category-${key}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (performance.now() < deadline) {
        frameRef.current = requestAnimationFrame(scrollWhenReady);
      }
    };
    frameRef.current = requestAnimationFrame(scrollWhenReady);
  }, [onJump, showCategoriesView]);

  return (
    // top-0: the home header above isn't sticky, so the bar pins to the top of the screen.
    <div
      dir="rtl"
      className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 shadow-sm"
    >
      <div className="overflow-x-auto scrollbar-none">
        <div className="flex gap-1 px-3 py-2 min-w-max">
          {Object.entries(GAME_CATEGORIES).map(([key, category]) => {
            const Icon = category.icon;
            return (
              <button
                key={key}
                onClick={() => handleClick(key)}
                aria-label={category.title}
                className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl hover:bg-purple-50 dark:hover:bg-gray-700 transition-colors group shrink-0"
              >
                <div className={`w-8 h-8 rounded-lg bg-linear-to-br ${category.gradient} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs text-gray-600 dark:text-gray-300 font-medium leading-tight w-16 text-center line-clamp-2 text-balance">
                  {category.title.replace('📚 ', '').replace('🕹️ ', '')}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
