'use client';
import { useState, useEffect } from 'react';
import type { GAME_ITEMS_MAP } from '@/lib/constants/gameItemsMap';
import { speak } from '@/lib/utils/speech/speaker';
import type { BaseGameItem } from '@/lib/types/core/base';
import { safeGetItem, safeSetItem } from '@/lib/utils/safeStorage';
import { getLocalDateKey, getLocalDayIndex } from '@/lib/utils/engagement/localDate';

const STORAGE_KEY = 'votd_last_shown';

function getTodayKey(): string {
  return getLocalDateKey();
}

/** Decks whose picture is not the item's Hebrew text (phonics: 🦁 for the letter א). */
const SKIP_TYPES = new Set<string>(['phonics']);

export function pickWordOfTheDay(itemsMap: typeof GAME_ITEMS_MAP): BaseGameItem | null {
  const allItems: BaseGameItem[] = [];
  const seen = new Set<string>();

  for (const [gameType, items] of Object.entries(itemsMap)) {
    if (!items || SKIP_TYPES.has(gameType)) continue;
    for (const item of items) {
      if (item.hebrew && !seen.has(item.name)) {
        seen.add(item.name);
        allItems.push(item);
      }
    }
  }

  if (allItems.length === 0) return null;
  const dayIndex = getLocalDayIndex();
  return allItems[dayIndex % allItems.length] ?? null;
}

export function useVocabularyOfTheDay() {
  const [word, setWord] = useState<BaseGameItem | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const today = getTodayKey();
    const lastShown = safeGetItem(STORAGE_KEY);
    if (lastShown === today) return;

    let cancelled = false;
    let speakTimer: ReturnType<typeof setTimeout> | undefined;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    // Every card deck is ~40 KB gzipped: load it after the page is up, and only
    // on the first visit of the day, instead of in the home page's first-load JS.
    import('@/lib/constants/gameItemsMap')
      .then(({ GAME_ITEMS_MAP: itemsMap }) => {
        if (cancelled) return;
        const item = pickWordOfTheDay(itemsMap);
        if (!item) return;

        safeSetItem(STORAGE_KEY, today);
        setWord(item);
        setVisible(true);

        speakTimer = setTimeout(() => {
          speak(`הַמִּלָּה שֶׁל הַיּוֹם הִיא ${item.hebrewNikud ?? item.hebrew}`).catch(() => {});
        }, 600);
        hideTimer = setTimeout(() => setVisible(false), 4600);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      clearTimeout(speakTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return { word, visible, dismiss: () => setVisible(false) };
}
