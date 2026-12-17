'use client';

import { PATH, GRID_ROWS, GRID_COLS, isOnPath } from '../letterDefenderStore';
import type { Enemy, Tower } from '../letterDefenderStore';

interface Props {
  enemies: Enemy[];
  towers: Tower[];
  onCellClick: (row: number, col: number) => void;
}


export default function DefenderGrid({ enemies, towers, onCellClick }: Props) {
  // Cells are positioned in percent, so the board scales to the container (max 540px, fits phones).
  const cellW = 100 / GRID_COLS;
  const cellH = 100 / GRID_ROWS;
  const cellStyle = (r: number, c: number, inset = 0) => ({
    top: `${r * cellH + inset * cellH}%`,
    left: `${c * cellW + inset * cellW}%`,
    width: `${cellW * (1 - 2 * inset)}%`,
    height: `${cellH * (1 - 2 * inset)}%`,
  });

  return (
    <div
      className="relative w-full max-w-135 rounded-2xl overflow-hidden border-2 border-gray-300 shadow-inner"
      style={{ aspectRatio: `${GRID_COLS} / ${GRID_ROWS}`, background: '#e8f4e8' }}
    >
      {/* Path cells */}
      {PATH.map(([r, c], i) => (
        <div
          key={`p${r}-${c}`}
          className="absolute bg-amber-100 border border-amber-300 flex items-center justify-center text-xs text-amber-400 select-none"
          style={cellStyle(r, c)}
        >
          {i === 0 && <span className="text-green-600 font-bold text-sm">▶</span>}
          {i === PATH.length - 1 && <span className="text-red-500 font-bold text-sm">🏁</span>}
        </div>
      ))}

      {/* Non-path cells — clickable for tower placement */}
      {Array.from({ length: GRID_ROWS }, (_, r) =>
        Array.from({ length: GRID_COLS }, (_, c) => {
          if (isOnPath(r, c)) return null;
          const hasTower = towers.some(t => t.row === r && t.col === c);
          return (
            <div
              key={`c${r}-${c}`}
              onClick={() => onCellClick(r, c)}
              className={`absolute border border-gray-200 flex items-center justify-center cursor-pointer select-none transition-colors duration-150 ${hasTower ? 'bg-blue-100 border-blue-300' : 'bg-green-50 hover:bg-green-100'}`}
              style={cellStyle(r, c)}
            >
              {hasTower && <span className="text-2xl">🏰</span>}
            </div>
          );
        })
      )}

      {/* Enemies */}
      {enemies.map(enemy => {
        const idx = Math.min(enemy.pathIndex, PATH.length - 1);
        const pos = PATH[idx];
        if (!pos) return null;
        const [r, c] = pos;
        return (
          <div
            key={enemy.id}
            className="absolute flex items-center justify-center rounded-lg border-2 font-bold text-xs select-none"
            style={{
              ...cellStyle(r, c, 0.09),
              transition: 'top 0.8s ease, left 0.8s ease, opacity 0.5s, transform 0.5s',
              opacity: enemy.dying ? 0 : 1,
              transform: enemy.dying ? 'scale(0) rotate(90deg)' : 'scale(1)',
              background: 'linear-gradient(135deg, #fee2e2, #fecaca)',
              borderColor: '#f87171',
              color: '#b91c1c',
              zIndex: 10,
            }}
          >
            {enemy.label}
          </div>
        );
      })}
    </div>
  );
}
