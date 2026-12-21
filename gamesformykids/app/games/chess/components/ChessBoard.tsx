'use client';

import { useChessStore } from '../store/useChessStore';
import ChessSquare from './ChessSquare';
import { FILES_HEB as FILES } from '../logic/chessTypes';

const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

const key = (row: number, col: number) => `${row},${col}`;

export default function ChessBoard() {
  const board = useChessStore((s) => s.board);
  const selected = useChessStore((s) => s.selected);
  const validMoves = useChessStore((s) => s.validMoves);
  const lastMove = useChessStore((s) => s.lastMove);
  const phase = useChessStore((s) => s.phase);
  const turn = useChessStore((s) => s.turn);
  const selectSquare = useChessStore((s) => s.selectSquare);

  // Per-square highlight sets are computed once here, not in each of the 64 squares
  const validDests = new Set(validMoves.map(m => key(m.to.row, m.to.col)));
  const lastMoveSquares = new Set(
    lastMove ? [key(lastMove.from.row, lastMove.from.col), key(lastMove.to.row, lastMove.to.col)] : [],
  );
  // `turn` is the side to move, i.e. the side that is in check
  const checkedKing = phase === 'check' ? `${turn}K` : null;

  return (
    // A chessboard reads left to right (file א on the left, white's king on its right) even on an RTL page.
    <div dir="ltr" className="flex items-start gap-1">
      {/* Rank labels */}
      <div className="flex flex-col">
        {RANKS.map(rank => (
          <div key={rank} className="w-4 h-10 sm:h-12 flex items-center justify-center">
            <span className="text-amber-800/60 text-xs font-semibold">{rank}</span>
          </div>
        ))}
      </div>

      {/* Board */}
      <div className="flex flex-col">
        <div
          className="rounded-xl overflow-hidden shadow-2xl shadow-black/80"
          style={{
            padding: '6px',
            background: 'linear-gradient(145deg, #6b3a1f 0%, #3d1f0a 50%, #6b3a1f 100%)',
            boxShadow: '0 0 0 1px rgba(255,200,100,0.15), 0 20px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,200,100,0.2)',
          }}
        >
          <div className="rounded-lg overflow-hidden" style={{ boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.6)' }}>
            {board.map((boardRow, r) => (
              <div key={r} className="flex">
                {boardRow.map((piece, c) => (
                  <ChessSquare
                    key={c}
                    row={r}
                    col={c}
                    piece={piece}
                    isSelected={selected?.row === r && selected?.col === c}
                    isValidDest={validDests.has(key(r, c))}
                    isLastMove={lastMoveSquares.has(key(r, c))}
                    isKingInCheck={checkedKing !== null && piece === checkedKing}
                    onSelect={selectSquare}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* File labels */}
        <div className="flex mt-1 px-1.5">
          {FILES.map(f => (
            <div key={f} className="w-10 sm:w-12 flex items-center justify-center">
              <span className="text-amber-800/60 text-xs font-semibold">{f}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
