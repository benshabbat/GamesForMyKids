'use client';

import { useEffect, useState } from 'react';
import { useWordChainGame } from '@/lib/quiz/useWordChainGame';
import { useTimeout } from '@/hooks/shared/useTimeout';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { QuizMenuScreen, QuizResultScreen } from '@/components/game/quiz';
import WordChainQuestion from '@/components/game/quiz/screens/WordChainQuestion';

const CORRECTION_MS = 2000;

/** "מילה אחת" / "2 מילים" */
export function wordsCountLabel(n: number): string {
  return n === 1 ? 'מילה אחת' : `${n} מילים`;
}

export function wordChainResultText(score: number): { title: string; subtitle: string } {
  if (score >= 10) return { title: '🏆 שרשרת שלמה!', subtitle: 'הגעת ל-10 מילים — מדהים!' };
  if (score === 0) return { title: 'אפשר לנסות שוב!', subtitle: 'בפעם הבאה נצליח לשרשר יותר' };
  return { title: 'כל הכבוד!', subtitle: `הצלחת לשרשר ${wordsCountLabel(score)}` };
}

export default function WordChainGame() {
  const {
    phase, chain, currentWord, lastLetter, choices, score, mistake,
    startGame, selectAnswer, restart,
  } = useWordChainGame();
  const timeout = useTimeout();
  // Save the chain length the result screen shows, once, on playing → result.
  const { saveGameResultRef } = useGameCompletion('word-chain');
  usePhaseGameCompletion(phase, saveGameResultRef, () => ({ score, level: 1 }), ['result']);
  const [dismissed, setDismissed] = useState<typeof mistake>(null);
  const correcting = mistake !== null && dismissed !== mistake;

  // After a wrong pick, show the right word briefly before the result screen.
  useEffect(() => {
    if (phase === 'result' && mistake) timeout.set(() => setDismissed(mistake), CORRECTION_MS);
    else timeout.clear();
  }, [phase, mistake, timeout]);

  if (phase === 'result' && mistake && correcting) {
    return (
      <div className="min-h-screen bg-linear-to-br from-indigo-100 to-violet-200 flex items-center justify-center p-4" dir="rtl" role="status">
        <div className="bg-white rounded-3xl shadow-2xl p-6 max-w-md w-full text-center">
          <p className="text-4xl mb-2">🤔</p>
          <p className="text-lg font-bold text-red-600 mb-2">
            <span className="line-through">{mistake.picked}</span> לא מתחילה ב-{mistake.letter}
          </p>
          <p className="text-gray-600 mb-2">המילה הנכונה הייתה:</p>
          <p className="text-3xl font-black text-green-600">{mistake.correct.join(' / ')}</p>
        </div>
      </div>
    );
  }

  if (phase === 'menu') {
    return (
      <QuizMenuScreen
        emoji="🔗"
        title="שרשרת מילים"
        description="כל מילה מתחילה באות האחרונה של הקודמת — בנה שרשרת של 10 מילים!"
        theme="indigo"
        buttonLabel="🔗 בואו נשרשר!"
        onStart={startGame}
      />
    );
  }

  if (phase === 'playing' && currentWord) {
    return (
      <WordChainQuestion
        chain={chain}
        currentWord={currentWord}
        lastLetter={lastLetter}
        choices={choices}
        score={score}
        onSelect={selectAnswer}
      />
    );
  }

  const result = wordChainResultText(score);
  return (
    <QuizResultScreen
      onRestart={restart}
      theme="indigo"
      title={result.title}
      subtitle={result.subtitle}
      correctCount={score}
      total={10}
    />
  );
}
