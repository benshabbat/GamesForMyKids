'use client';
import { useState, useCallback } from 'react';
import { speakHebrew, cancelSpeech } from '@/lib/utils/speech/speaker';
import { shuffle } from '@/lib/utils';

export function splitIntoTeams(names: string[], numTeams: number): string[][] {
  const shuffled = shuffle(names);
  const teams: string[][] = Array.from({ length: numTeams }, () => []);
  shuffled.forEach((name, i) => { teams[i % numTeams]!.push(name); });
  return teams;
}

/** All teams in one sentence: "קבוצה 1: דן, מיה. קבוצה 2: …". */
export function teamsAnnouncement(teams: string[][]): string {
  return teams.map((team, i) => `קְבוּצָה ${i + 1}: ${team.join(', ')}`).join('. ');
}

export function useTeamPicker() {
  const [namesInput, setNamesInput] = useState('');
  const [numTeams, setNumTeams]     = useState(2);
  const [teams, setTeams]           = useState<string[][] | null>(null);
  const [error, setError]           = useState('');

  const divide = useCallback(() => {
    const names = namesInput.split('\n').map(n => n.trim()).filter(Boolean);
    if (names.length < numTeams) {
      setError(`נדרשים לפחות ${numTeams} שמות לחלוקה ל-${numTeams} קבוצות`);
      return;
    }
    setError('');
    const result = splitIntoTeams(names, numTeams);
    setTeams(result);
    // One utterance for all teams. The old per-team timers guessed how long each team took to
    // read; speech refuses to start while something is still being said, so later teams were
    // often skipped, and after "ערבב שוב" the old teams kept being read over the new ones.
    void speakHebrew(teamsAnnouncement(result), { interrupt: true });
  }, [namesInput, numTeams]);

  const editNames = useCallback(() => {
    cancelSpeech();
    setTeams(null);
  }, []);

  return {
    namesInput, setNamesInput,
    numTeams, setNumTeams,
    teams,
    error,
    divide,
    reshuffle: divide,
    editNames,
  };
}
