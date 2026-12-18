/**
 * ===============================================
 * lib/stores — Zustand Global State
 * ===============================================
 * יצוא מרכזי לכל ה-stores.
 *
 * שימוש:
 *   import { useAuthStore, useGameStore, useUIStore } from '@/lib/stores';
 */

// Auth

// Game
export { useGameStore } from './gameStore';

// UI / Notifications
export {
  useUIStore,
  useNotifications,
} from './uiStore';
export type { Notification, NotificationType } from './uiStore';

// Game Type

// Game Progress
export { useGameProgressStore } from './gameProgressStore';

// Game Session (currentChallenge / options / showCelebration / wrongAttempts)

// Quiz Game Session (phase / index / score / selected / isCorrect — quiz games)
export { useQuizGameStore } from './quizGameStore';

// Game Actions (startGame / handleItemClick / resetGame / speakItemName / hints)

// Display settings (nikud / real photos / English / holiday themes — persisted)

// Home Page (selectedCategory / showAllGames)
export { useHomePageStore } from './homePageStore';

// Game Difficulty (difficulty — persisted)

// Progress Tracking (allSessions — persisted)

// Game Hints (hints / revealedHintsCount — session-level)

// User Profile (profile / settings / loading / error — Supabase)

// Achievements (achievements / loading / error — Supabase)

// Game Progress Data (progress[] / loading / error — Supabase)

// Featured Game (daily featured game / ageGroups — shared across marketing components)

// Game Audio (audioContext / speechEnabled — initialized once, shared)

// Favorites (favoriteIds — persisted in localStorage)
export { useFavoritesStore } from './favoritesStore';

// Challenge Stores (current challenge for visual rendering)

// Child Profiles (multi-child switcher — persisted)

// Store utilities

