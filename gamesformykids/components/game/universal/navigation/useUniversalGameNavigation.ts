'use client';

import { useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getGameNavigation } from "@/lib/utils/game/gameNavigation";
import { GamesRegistry } from "@/lib/registry/gamesRegistry";
import { ROUTES } from "@/lib/constants/routes";

interface UseUniversalGameNavigationOptions {
  showHomeButton?: boolean;
}

interface UseGameNavigationLinksReturn {
  gameId: string;
  currentGame: ReturnType<typeof GamesRegistry.getGameById>;
  navigation: ReturnType<typeof getGameNavigation>;
}

interface UseUniversalGameNavigationReturn extends UseGameNavigationLinksReturn {
  /** אם false — הקומפוננט לא צריך לרנדר כלום */
  shouldRender: boolean;
}

/** An open modal keeps Escape for itself (closing it), never "go home". */
const OPEN_MODAL_SELECTOR = '[aria-modal="true"], dialog[open]';

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
}

/**
 * המשחק הנוכחי וקישורי קודם/הבא, לפי ה-URL — בלי side effects.
 * Safe to call from any component (e.g. a win screen's "next game" button); only
 * UniversalGameNavigation should use useUniversalGameNavigation below.
 */
export function useGameNavigationLinks(): UseGameNavigationLinksReturn {
  const pathname = usePathname();

  // Extract the game ID as the segment immediately after "/games/",
  // not the last segment (which may be a sub-route like "/alef").
  const pathSegments = pathname.split("/");
  const gamesIndex = pathSegments.indexOf("games");
  const gameId = gamesIndex >= 0 ? pathSegments[gamesIndex + 1] || "" : "";
  const currentGame = GamesRegistry.getGameById(gameId);
  const navigation = useMemo(() => getGameNavigation(gameId), [gameId]);

  return { gameId, currentGame, navigation };
}

/**
 * לוגיקת סרגל הניווט האוניברסלי (UniversalGameNavigation בלבד — it owns page-wide state):
 * - מחלץ את ה-gameId מה-URL, מוצא את המשחק הנוכחי ומחשב קישורי קודם/הבא
 * - מסמן `data-game-nav` על ה-body (מסתיר את כפתור הקול הצף)
 * - מאזין ל-Escape לחזרה הביתה
 */
export function useUniversalGameNavigation({
  showHomeButton = true,
}: UseUniversalGameNavigationOptions = {}): UseUniversalGameNavigationReturn {
  const router = useRouter();
  const { gameId, currentGame, navigation } = useGameNavigationLinks();

  const shouldRender = Boolean(gameId && currentGame && gameId !== "games");

  // Tells the floating sound toggle (root layout) to step aside: this bar has its own.
  useEffect(() => {
    if (!shouldRender) return;
    document.body.dataset.gameNav = "";
    return () => { delete document.body.dataset.gameNav; };
  }, [shouldRender]);

  useEffect(() => {
    if (!currentGame || !showHomeButton) return;

    let pending: number | undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (isTypingTarget(event.target) || document.querySelector(OPEN_MODAL_SELECTOR)) return;
      // Window listeners run in the order they were added, and this one is usually added
      // before the game's (the layout mounts first). Decide after the dispatch, so a game
      // that claims Escape with preventDefault() — Tetris pause, a menu's own Esc — keeps it.
      window.clearTimeout(pending);
      pending = window.setTimeout(() => {
        if (!event.defaultPrevented) router.push(ROUTES.HOME);
      }, 0);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(pending);
    };
  }, [showHomeButton, currentGame, router]);

  return { gameId, currentGame, navigation, shouldRender };
}
