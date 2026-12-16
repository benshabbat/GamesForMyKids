'use client';
import { useState } from 'react';

/**
 * Free-text filter over a list. `matches` receives the trimmed, lower-cased
 * term and is only called when the term is non-empty.
 */
export function useSearchFilter<T>(rows: readonly T[], matches: (row: T, term: string) => boolean) {
  const [search, setSearch] = useState('');
  const term = search.trim().toLowerCase();
  const filtered = term ? rows.filter((row) => matches(row, term)) : rows;
  return { search, setSearch, filtered };
}
