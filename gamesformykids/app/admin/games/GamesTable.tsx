'use client';

import { useState } from 'react';
import { setGameOverride } from '@/lib/supabase/adminService';
import type { GameOverrideStatus } from '@/lib/registry/gameOverrides';
import { useAdminAction } from '../hooks/useAdminAction';
import { useSearchFilter } from '../hooks/useSearchFilter';
import { AdminSearchInput } from '../components/AdminSearchInput';
import { AdminError } from '../components/AdminError';

export interface AdminGameRow {
  id: string;
  title: string;
  emoji: string;
  available: boolean;
  status: GameOverrideStatus;
  playerCount: number;
}

const STATUS_LABEL: Record<GameOverrideStatus, string> = {
  visible: 'רגיל',
  hidden: 'מוסתר',
  featured: 'מומלץ',
};

const matchesGame = (g: AdminGameRow, term: string) =>
  g.title.toLowerCase().includes(term) || g.id.includes(term);

export function GamesTable({ games }: { games: AdminGameRow[] }) {
  const [rows, setRows] = useState(games);
  const { search, setSearch, filtered } = useSearchFilter(rows, matchesGame);
  const { run, error, isRowBusy } = useAdminAction();

  function handleStatusChange(gameId: string, status: GameOverrideStatus) {
    run(() => setGameOverride(gameId, status), {
      rowId: gameId,
      onSuccess: () => setRows((prev) => prev.map((g) => (g.id === gameId ? { ...g, status } : g))),
    });
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <AdminSearchInput value={search} onChange={setSearch} placeholder="חיפוש משחק..." ariaLabel="חיפוש משחק" />

      <AdminError message={error} />

      <div className="overflow-x-auto max-h-[70vh]">
        <table className="w-full text-sm text-right">
          <thead className="sticky top-0 bg-white">
            <tr className="border-b border-gray-100 text-gray-500">
              <th className="py-2 px-2 font-medium">משחק</th>
              <th className="py-2 px-2 font-medium">שחקנים</th>
              <th className="py-2 px-2 font-medium">סטטוס</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((g) => {
              const busy = isRowBusy(g.id);
              return (
                <tr key={g.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2 px-2">
                    <span className="me-2">{g.emoji}</span>
                    {g.title}
                    {!g.available && (
                      <span className="ms-2 text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                        לא זמין בקוד
                      </span>
                    )}
                  </td>
                  <td className="py-2 px-2 text-gray-500">{g.playerCount}</td>
                  <td className="py-2 px-2">
                    <select
                      aria-label={`סטטוס עבור ${g.title}`}
                      value={g.status}
                      disabled={busy}
                      onChange={(e) => handleStatusChange(g.id, e.target.value as GameOverrideStatus)}
                      className="text-xs border border-gray-200 rounded-lg px-2 py-1 disabled:opacity-40"
                    >
                      {(Object.keys(STATUS_LABEL) as GameOverrideStatus[]).map((status) => (
                        <option key={status} value={status}>
                          {STATUS_LABEL[status]}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="text-center text-gray-400 py-6">לא נמצאו משחקים</p>}
      </div>
    </div>
  );
}
