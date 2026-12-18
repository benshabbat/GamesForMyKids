'use client';

import React from 'react';
import MenuScreen, { MENU_LOOKS } from './MenuScreen';

interface CanvasMenuOverlayProps {
  emoji: string;
  title: string;
  description: React.ReactNode;
  onStart: () => void;
  best?: number;
  bestSuffix?: string;
  startLabel?: string;
  backdropClass?: string;
  cardWidth?: string;
  titleColor?: string;
  titleSize?: string;
  emojiSize?: string;
  buttonClass?: string;
}

/** Start menu drawn over a canvas game: the overlay look of MenuScreen. */
export function CanvasMenuOverlay({
  backdropClass = "rounded-3xl bg-black/60",
  cardWidth = "w-72",
  titleColor = "text-gray-700",
  titleSize = "text-2xl",
  emojiSize = "text-5xl",
  startLabel = "🚀 התחל!",
  buttonClass = "bg-gradient-to-l from-gray-600 to-gray-800 shadow-lg hover:opacity-90",
  ...menu
}: CanvasMenuOverlayProps) {
  const o = MENU_LOOKS.overlay;
  return (
    <MenuScreen
      {...menu}
      look={{
        ...o,
        frame: `${o.frame} ${backdropClass}`,
        card: `${o.card} ${cardWidth}`,
        emoji: `${emojiSize} ${o.emoji}`,
        title: `${titleSize} ${o.title}`,
      }}
      titleColor={titleColor}
      startLabel={startLabel}
      buttonClass={buttonClass}
    />
  );
}
