'use client';

import { useState, useCallback } from 'react';
import { useUniversalGame } from '@/hooks/shared/game-state/useUniversalGame';
import type { BaseGameItem } from '@/lib/types';
import GenericStartScreen from "./GenericStartScreen";
import StartScreenItemCard from "../cards/StartScreenItemCard";
import { StudyFirstPhase } from './StudyFirstPhase';
import RealPhotoToggleButton from '../buttons/RealPhotoToggleButton';
import PrintWorksheetButton from '../buttons/PrintWorksheetButton';
import { REAL_PHOTO_CARD_MAP } from '../GameCardMap';
import { useSpeedBurstStore } from '@/lib/stores/speedBurstStore';
import { START_SCREEN_CHIP } from './startScreenTheme';

/** The start screen's toggle chips (study first, speed mode, mistakes review). */
const CHIP = 'flex items-center gap-1.5 min-h-11 px-3 py-2 rounded-xl text-sm font-semibold border-2 transition-[background-color,border-color,box-shadow,color]';

export default function AutoStartScreen() {
  const { config, speakItemName, gameType, items, startGame, lastMistakeItems, startMistakeReview } = useUniversalGame();
  const [studyMode, setStudyMode] = useState(false);
  const [inStudy, setInStudy] = useState(false);
  const speedEnabled = useSpeedBurstStore((s) => s.enabled);
  const toggleSpeed = useSpeedBurstStore((s) => s.toggle);

  const handleStartWithStudy = useCallback(() => setInStudy(true), []);
  const handleStudyComplete = useCallback(() => {
    setInStudy(false);
    startGame();
  }, [startGame]);

  if (!config) {
    return (
      <div className="text-center p-8">
        <p className="text-xl text-red-500">Game type not supported: {gameType}</p>
      </div>
    );
  }

  if (inStudy) {
    return (
      <div className="min-h-screen" style={{ background: config.colors?.background || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <StudyFirstPhase
          items={(items as BaseGameItem[]).slice(0, 20)}
          onSpeak={(name) => speakItemName?.(name)}
          onComplete={handleStudyComplete}
        />
      </div>
    );
  }

  return (
    <GenericStartScreen<BaseGameItem>
      renderItem={(item) => {
        if (!item || typeof item !== 'object') return null;
        return (
          <StartScreenItemCard
            key={item.name || String(item)}
            item={item}
            onClick={() => speakItemName?.(item.name || '')}
            showSoundIcon={!!config.grid?.showSpeaker}
          />
        );
      }}
      customOnStart={studyMode ? handleStartWithStudy : undefined}
      extraControls={
        <div className="flex justify-center gap-2 flex-wrap mt-4">
          <button
            onClick={() => setStudyMode(v => !v)}
            className={`${CHIP} ${studyMode ? 'bg-amber-400 border-amber-500 text-amber-900 shadow-md' : START_SCREEN_CHIP}`}
            aria-pressed={studyMode}
          >
            📖 {studyMode ? 'לימוד קודם ✓' : 'לימוד קודם'}
          </button>
          <button
            onClick={toggleSpeed}
            className={`${CHIP} ${speedEnabled ? 'bg-yellow-400 border-yellow-500 text-yellow-900 shadow-md' : START_SCREEN_CHIP}`}
            aria-pressed={speedEnabled}
            title="מצב מהירות — 60 שניות לענות על כמה שיותר שאלות"
          >
            ⚡ {speedEnabled ? 'מהיר ✓' : 'מהיר'}
          </button>
          {gameType && gameType in REAL_PHOTO_CARD_MAP && <RealPhotoToggleButton />}
          <PrintWorksheetButton items={items as BaseGameItem[]} title={config.title ?? gameType ?? ''} colorClassName={START_SCREEN_CHIP} />
          {lastMistakeItems.length >= 2 && (
            <button
              onClick={() => startMistakeReview()}
              className={`${CHIP} bg-rose-500 border-rose-600 text-white hover:bg-rose-600 shadow-md`}
            >
              🔁 תרגל טעויות ({lastMistakeItems.length})
            </button>
          )}
        </div>
      }
    />
  );
}
