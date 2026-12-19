"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Home, ArrowLeft, ArrowRight } from "lucide-react";
import { useUniversalGameNavigation } from "./useUniversalGameNavigation";
import { ROUTES } from "@/lib/constants/routes";
import GameIcon from "@/components/game/GameIcon";
import SoundToggleButton from "@/components/ui/SoundToggleButton";

interface UniversalGameNavigationProps {
  showHomeButton?: boolean;
}

export default function UniversalGameNavigation({
  showHomeButton = true,
}: UniversalGameNavigationProps) {
  const [mounted, setMounted] = useState(false);
  const { currentGame, navigation, shouldRender } =
    useUniversalGameNavigation({ showHomeButton });

  useEffect(() => { setMounted(true); }, []);

  if (!mounted || !shouldRender) return null;

  return (
    <nav
      aria-label="ניווט בין משחקים"
      className="fixed top-4 inset-x-2 sm:inset-x-4 z-50 flex justify-between items-center gap-1.5 pointer-events-none"
    >
      {/* ימין — קודם (first in DOM = right side in RTL flex) */}
      <div className="flex gap-2 pointer-events-auto">
        {navigation.previous && (
          <Link
            href={navigation.previous.href}
            className="bg-blue-600/95 backdrop-blur-sm hover:bg-blue-700 text-white font-bold min-h-11 py-2 px-3 md:py-3 md:px-4 rounded-xl shadow-lg transition-[transform,colors] duration-200 hover:scale-105 active:scale-95 flex items-center gap-2 text-sm md:text-base border-2 border-blue-500 hover:border-blue-400"
            title={navigation.previous.title}
            aria-label={`משחק קודם: ${navigation.previous.title}`}
          >
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
            {/* Below 360px there is no room for the emoji next to the arrow. */}
            <span className="flex max-[359px]:hidden">
              <GameIcon game={navigation.previous} emojiClassName="text-base md:text-lg" iconClassName="w-4 h-4 md:w-5 md:h-5" />
            </span>
            <span className="hidden lg:inline">
              {navigation.previous.title}
            </span>
          </Link>
        )}
      </div>

      {/* מרכז — בית + שם משחק נוכחי */}
      <div className="flex min-w-0 gap-1.5 sm:gap-2 pointer-events-auto items-center">
        {showHomeButton && (
          <Link
            href={ROUTES.HOME}
            className="bg-white/90 backdrop-blur-sm hover:bg-white text-gray-800 font-bold min-h-11 py-2 px-3 md:py-3 md:px-4 rounded-xl shadow-lg transition-[transform,colors] duration-200 hover:scale-105 active:scale-95 flex items-center gap-2 text-sm md:text-base border-2 border-gray-200 hover:border-purple-300"
            title="חזרה לעמוד הראשי (ESC)"
            aria-label="חזרה לעמוד הראשי"
          >
            <Home className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
            <span className="hidden md:inline">בית</span>
          </Link>
        )}

        <SoundToggleButton variant="inline" />

        {currentGame && (
          <div
            className="min-w-0 line-clamp-2 leading-tight bg-gray-900/90 backdrop-blur-sm text-white px-2 sm:px-3 py-1 md:px-4 md:py-2 rounded-xl text-sm md:text-base font-medium"
            aria-current="page"
          >
            {currentGame.title}
          </div>
        )}
      </div>

      {/* שמאל — הבא (last in DOM = left side in RTL flex) */}
      <div className="flex gap-2 pointer-events-auto">
        {navigation.next && (
          <Link
            href={navigation.next.href}
            className="bg-green-700/95 backdrop-blur-sm hover:bg-green-800 text-white font-bold min-h-11 py-2 px-3 md:py-3 md:px-4 rounded-xl shadow-lg transition-[transform,colors] duration-200 hover:scale-105 active:scale-95 flex items-center gap-2 text-sm md:text-base border-2 border-green-600 hover:border-green-500"
            title={navigation.next.title}
            aria-label={`משחק הבא: ${navigation.next.title}`}
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
            <span className="flex max-[359px]:hidden">
              <GameIcon game={navigation.next} emojiClassName="text-base md:text-lg" iconClassName="w-4 h-4 md:w-5 md:h-5" />
            </span>
            <span className="hidden lg:inline">{navigation.next.title}</span>
          </Link>
        )}
      </div>
    </nav>
  );
}

