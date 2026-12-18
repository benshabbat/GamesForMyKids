/** Running tally of the timed multiple-choice race games (math-race, letter-race). */
interface RaceTally {
  score:   number;
  streak:  number;
  total:   number;
  correct: number;
}

/**
 * State update for one answer: 10 points, or 20 from the third correct answer in a row on;
 * a wrong answer resets the streak. Both count towards `total`.
 */
export function scoreRaceAnswer({ score, streak, total, correct }: RaceTally, isCorrect: boolean) {
  const newTotal = total + 1;
  if (!isCorrect) return { streak: 0, total: newTotal, feedback: 'wrong' as const };
  const newStreak = streak + 1;
  const pts = newStreak >= 3 ? 20 : 10;
  return { score: score + pts, streak: newStreak, total: newTotal, correct: correct + 1, feedback: 'correct' as const };
}
