'use client';
import { useState, useEffect } from 'react';
import { GAME_ITEMS_MAP } from '@/lib/constants/gameItemsMap';
import { speak } from '@/lib/utils/speech/speaker';
import type { BaseGameItem } from '@/lib/types/core/base';
import { safeGetItem, safeSetItem } from '@/lib/utils/safeStorage';
import { getLocalDateKey, getLocalDayIndex } from '@/lib/utils/engagement/localDate';

const STORAGE_KEY = 'votd_last_shown';

function getTodayKey(): string {
  return getLocalDateKey();
}

function pickWordOfTheDay(): BaseGameItem | null {
  const allItems: BaseGameItem[] = [];
  const seen = new Set<string>();

  for (const items of Object.values(GAME_ITEMS_MAP)) {
    if (!items) continue;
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

    const item = pickWordOfTheDay();
    if (!item) return;

    safeSetItem(STORAGE_KEY, today);
    setWord(item);
    setVisible(true);

    const speakTimer = setTimeout(() => {
      speak(`הַמִּלָּה שֶׁל הַיּוֹם הִיא ${item.hebrew}`).catch(() => {});
    }, 600);

    const hideTimer = setTimeout(() => setVisible(false), 4600);

    return () => {
      clearTimeout(speakTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return { word, visible, dismiss: () => setVisible(false) };
}
