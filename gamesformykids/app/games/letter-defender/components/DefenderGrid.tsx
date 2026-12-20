'use client';

import { PATH, GRID_ROWS, GRID_COLS, isOnPath } from '../letterDefenderConfig';
import type { Enemy, EnemyOutcome } from '../letterDefenderConfig';

interface Props {
  enemies: Enemy[];
  onTap: (id: number) => void;
}

// Every word looks the same while it walks, so only reading tells the real word apart.
const OUTCOME_STYLE: Record<EnemyOutcome, { bg: string; border: string; scale: string }> = {
  zapped:  { bg: '#fee2e2', border: '#ef4444', scale: 'scale(0) rotate(90deg)' },
  mistake: { bg: '#fee2e2', border: '#ef4444', scale: 'scale(1.3)' },
  home:    { bg: '#dcfce7', border: '#22c55e', scale: 'scale(1.3)' },
  escaped: { bg: '#fee2e2', border: '#ef4444', scale: 'scale(1.3)' },
};

export default function DefenderGrid({ enemies, onTap }: Props) {
  // Cells are positioned in percent, so the board scales to the container (max 540px, fits phones).
  const cellW = 100 / GRID_COLS;
  const cellH = 100 / GRID_ROWS;
  const cellStyle = (r: number, c: number) => ({
    top: `${r * cellH}%`,
    left: `${c * cellW}%`,
    width: `${cellW}%`,
    height: `${cellH}%`,
  });

  return (
    <div className="relative w-full max-w-135" style={{ aspectRatio: `${GRID_COLS} / ${GRID_ROWS}` }}>
      {/* The board is clipped to its rounded frame; the words are not, so a word on an edge cell
          that is wider than the cell is not cut off. A ring (not a border) keeps both layers aligned. */}
      <div
        className="absolute inset-0 rounded-2xl overflow-hidden ring-2 ring-gray-300 shadow-inner"
        style={{ background: '#e8f4e8' }}
      >
        {/* Grass */}
        {Array.from({ length: GRID_ROWS }, (_, r) =>
          Array.from({ length: GRID_COLS }, (_, c) =>
            isOnPath(r, c) ? null : (
              <div key={`g${r}-${c}`} className="absolute border border-green-100 bg-green-50" style={cellStyle(r, c)} />
            ),
          ),
        )}

        {/* Path */}
        {PATH.map(([r, c], i) => (
          <div
            key={`p${r}-${c}`}
            className="absolute bg-amber-100 border border-amber-300 flex items-center justify-center select-none"
            style={cellStyle(r, c)}
          >
            {i === 0 && <span className="text-green-600 font-bold text-sm">▶</span>}
            {i === PATH.length - 1 && <span className="text-xl">🏰</span>}
          </div>
        ))}
      </div>

      {/* Words */}
      {enemies.map(enemy => {
        const idx = Math.min(enemy.pathIndex, PATH.length - 1);
        const pos = PATH[idx];
        if (!pos) return null;
        const [r, c] = pos;
        const done = enemy.outcome ? OUTCOME_STYLE[enemy.outcome] : null;
        // Centred on its cell and as wide as the word needs: a phone's cell (~30px) is narrower
        // than a 3-letter word, and words walk two cells apart, so a wider box never overlaps.
        return (
          <button
            key={enemy.id}
            type="button"
            // Pointer-down, not click: the word may step to the next cell between press and release.
            onPointerDown={() => onTap(enemy.id)}
            // Keyboard activation (Enter/Space) arrives as a click with detail 0
            onClick={(e) => { if (e.detail === 0) onTap(enemy.id); }}
            disabled={!!enemy.outcome}
            aria-label={enemy.label}
            className="absolute flex items-center justify-center rounded-lg border-2 px-1.5 font-black text-sm sm:text-base whitespace-nowrap select-none touch-manipulation cursor-pointer"
            style={{
              top: `${(r + 0.5) * cellH}%`,
              left: `${(c + 0.5) * cellW}%`,
              minWidth: `${cellW * 0.92}%`,
              height: `${cellH * 0.92}%`,
              // Override the site-wide 44px button minimum: taller than a cell, rows would overlap
              minHeight: 0,
              transition: 'top 0.8s ease, left 0.8s ease, opacity 0.5s, transform 0.5s',
              opacity: done ? 0 : 1,
              transform: `translate(-50%, -50%) ${done?.scale ?? 'scale(1)'}`,
              background: done?.bg ?? '#ffffff',
              borderColor: done?.border ?? '#64748b',
              color: '#1e293b',
              zIndex: 10,
            }}
          >
            {enemy.label}
          </button>
        );
      })}
    </div>
  );
}
