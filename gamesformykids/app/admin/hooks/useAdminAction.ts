'use client';
import { useState, useTransition } from 'react';
import type { ActionResult } from '@/lib/supabase/adminService';

interface RunOptions {
  /** Row the action belongs to, so only that row's buttons show as busy. */
  rowId?: string;
  onSuccess?: () => void;
}

/**
 * Runs admin server actions inside a transition: clears the previous error,
 * tracks which row is busy, and surfaces a failed action's message.
 */
export function useAdminAction() {
  const [error, setError] = useState<string | null>(null);
  const [pendingRowId, setPendingRowId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const run = (action: () => Promise<ActionResult>, { rowId, onSuccess }: RunOptions = {}) => {
    setError(null);
    setPendingRowId(rowId ?? null);
    startTransition(async () => {
      const result = await action();
      setPendingRowId(null);
      if (result.success) onSuccess?.();
      else setError(result.error ?? 'משהו השתבש');
    });
  };

  const isRowBusy = (rowId: string) => isPending && pendingRowId === rowId;

  return { run, error, isPending, isRowBusy };
}
