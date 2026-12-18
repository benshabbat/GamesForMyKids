'use client';

import GameResultCard, { scoreBestStats } from './GameResultCard';

interface ScoreBestConfig {
  emoji: string;
  title: string;
  gradientClass: string;
  buttonClass: string;
  /** Colours of the score cell, e.g. "bg-teal-50" / "text-teal-600" / "text-teal-400". */
  scoreBgClass?: string;
  scoreTextClass?: string;
  scoreLabelClass?: string;
  scoreLabel?: string;
  restartLabel?: string;
}

interface ScoreBestResultProps extends ScoreBestConfig {
  score: number;
  best: number;
  onRestart: () => void;
  shareText?: string;
}

/** Result card of the games that show only score + best: the score counts up, a new record gets a banner. */
export function ScoreBestResult({
  score, best, scoreBgClass, scoreTextClass, scoreLabelClass, scoreLabel, ...card
}: ScoreBestResultProps) {
  return (
    <GameResultCard
      {...card}
      stats={scoreBestStats(score, best, {
        label: scoreLabel, bgClass: scoreBgClass, textClass: scoreTextClass, labelClass: scoreLabelClass, countUp: true,
      })}
      classes={{ stats: 'grid grid-cols-2 gap-4' }}
      score={score}
      best={best}
      // These screens always celebrated, a zero score included.
      celebrate
    />
  );
}

interface ScoreBestResultScreenConfig extends ScoreBestConfig {
  shareTextFn: (score: number) => string;
}

export function createScoreBestResultScreen<S extends { score: number; best: number; startGame: () => void }>(
  config: ScoreBestResultScreenConfig,
  useGameHook: () => S,
  getConfig?: (state: S) => Partial<Pick<ScoreBestResultScreenConfig, 'emoji' | 'title'>>,
) {
  const { shareTextFn, ...card } = config;
  function ScoreBestResultScreen() {
    const state = useGameHook();
    const { score, best, startGame } = state;
    const dynamic = getConfig ? getConfig(state) : {};
    return (
      <ScoreBestResult
        {...card}
        {...dynamic}
        score={score}
        best={best}
        onRestart={startGame}
        shareText={shareTextFn(score)}
      />
    );
  }
  ScoreBestResultScreen.displayName = `ScoreBestResultScreen(${config.title})`;
  return ScoreBestResultScreen;
}
