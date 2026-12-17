import { Block, ToolType } from './types';
import { CANVAS_CONFIG } from './constants';
import { playTone } from '@/lib/utils/audio/playTone';

// Enhanced ID generator with prefix
export const generateBlockId = (() => {
  let id = 1;
  return () => `building-block-${id++}`;
})();

// Random spot where the whole block fits inside the building area (the area is only ~290px wide
// on a phone, so a fixed 400px range would drop blocks off-screen where they can't be reached).
export const getRandomPosition = (
  areaWidth = 400,
  areaHeight = 300,
  blockWidth: number = CANVAS_CONFIG.BLOCK_SIZE,
  blockHeight: number = CANVAS_CONFIG.BLOCK_SIZE,
) => {
  const padding = 10;
  const spanX = Math.max(0, areaWidth - blockWidth - padding * 2);
  const spanY = Math.max(0, areaHeight - blockHeight - padding * 2);

  return {
    x: padding + Math.random() * spanX,
    y: padding + Math.random() * spanY,
  };
};

/** On-screen width/height of a block, including the selection border and padding around it. */
export const getBlockFootprint = (block: Pick<Block, 'shape' | 'scale' | 'size'>) => {
  const side = CANVAS_CONFIG.BLOCK_SIZE * block.scale * block.size;
  const frame = 10; // 3px border + 2px padding on each side (BlockRenderer)
  if (block.shape === 'rectangle') return { width: side * 1.3 + frame, height: side * 0.7 + frame };
  return { width: side + frame, height: side + frame };
};

// Color selection logic
export const getBlockColor = (selectedTool: ToolType, selectedColor: string): string => {
  switch (selectedTool) {
    case 'rainbow':
      return `hsl(${Math.random() * 360}, 85%, 65%)`;
    case 'magic':
    case 'normal':
    default:
      return selectedColor;
  }
};

// Enhanced block properties
export const getBlockProperties = (selectedTool: ToolType) => {
  const baseProps = {
    rotation: 0,
    scale: 1,
    shadow: false,
    sparkles: false
  };

  if (selectedTool === 'magic') {
    return {
      ...baseProps,
      rotation: Math.random() * 360,
      scale: 0.8 + Math.random() * 0.4,
      shadow: true,
      sparkles: true
    };
  }

  return baseProps;
};

// Smooth rotation
export const rotateBlock = (block: Block, degrees: number = 90): Block => ({
  ...block,
  rotation: (block.rotation + degrees) % 360,
  sparkles: true
});

// Magic shuffle with enhanced effects
export const shuffleBlocks = (blocks: Block[]): Block[] => 
  blocks.map(block => ({
    ...block,
    color: `hsl(${Math.random() * 360}, 85%, 65%)`,
    rotation: Math.random() * 360,
    scale: 0.8 + Math.random() * 0.4,
    sparkles: true,
    shadow: true
  }));

// Audio feedback system — one short tone per action, only when the sound toggle is on
const SOUND_FREQUENCIES = { create: 523.25, rotate: 659.25, magic: 783.99 } as const;

export const playSound = (soundEnabled: boolean, soundType: 'create' | 'rotate' | 'magic' = 'create') => {
  if (!soundEnabled) return;
  playTone(SOUND_FREQUENCIES[soundType], 200);
};
