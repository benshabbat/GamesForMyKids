'use client';

import { type ReactNode, useEffect } from 'react';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { cancelSpeech, speakHebrew } from '@/lib/utils/speech/speaker';
import { QUIZ_THEMES, type QuizTheme } from './quizTheme';
import { QuizProgress } from './QuizProgress';
import { QuizAnswerGrid } from './QuizAnswerGrid';
import { QuizFeedback } from './QuizFeedback';

/** Lets the question appear before it is read. */
const SPEAK_DELAY_MS = 300;

interface Props {
  theme: QuizTheme;
  choices: string[];
  correctLabel: string;
  onSelect: (choice: string) => void;
  correctMsg?: string | undefined;
  wrongMsg?: string | undefined;
  funFact?: string | undefined;
  cardVariant?: 'themed' | 'white';
  cols?: 1 | 2 | undefined;
  renderChoice?: ((choice: string) => ReactNode) | undefined;
  /** The question read aloud on every new question, with a replay button under the card. */
  speakText?: string | undefined;
  children: ReactNode;
}

export function QuizQuestionShell({
  theme,
  choices,
  correctLabel,
  onSelect,
  correctMsg = '🎉 נכון מאוד!',
  wrongMsg,
  funFact,
  cardVariant = 'themed',
  cols,
  renderChoice,
  speakText,
  children,
}: Props) {
  const index = useQuizGameStore(s => s.index);
  const answered = useQuizGameStore(s => s.selected) !== null;

  // Read each new question once; `index` covers two questions with the same text.
  useEffect(() => {
    if (!speakText) return;
    const id = setTimeout(() => { void speakHebrew(speakText, { interrupt: true }); }, SPEAK_DELAY_MS);
    return () => clearTimeout(id);
  }, [speakText, index]);

  // Stop reading when the question screen goes away (result screen, leaving the game).
  const speaks = Boolean(speakText);
  useEffect(() => {
    if (!speaks) return;
    return () => cancelSpeech();
  }, [speaks]);

  const t = QUIZ_THEMES[theme];
  const cardCls = cardVariant === 'white'
    ? 'bg-white dark:bg-gray-700 shadow-xl rounded-2xl p-5 mb-5 text-center'
    : `${t.card} rounded-2xl p-5 mb-5 text-center`;
  return (
    <div className={`min-h-screen bg-gradient-to-br ${t.gradient} flex flex-col items-center justify-center p-4`} dir="rtl">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 max-w-lg w-full">
        <QuizProgress theme={theme} darkCard />
        <div className={cardCls}>
          {children}
        </div>
        {speakText && (
          <div className="flex justify-center -mt-2 mb-4">
            {/* Kept in place (invisible) once answered so the answers don't jump up. */}
            <button
              type="button"
              onClick={() => { void speakHebrew(speakText, { interrupt: true }); }}
              disabled={answered}
              aria-label="השמע את השאלה שוב"
              className={`inline-flex items-center justify-center min-h-11 px-5 py-2 rounded-full shadow font-bold text-base select-none ${t.badge} hover:brightness-95 active:scale-95 transition-[transform,filter] ${answered ? 'invisible' : ''}`}
            >
              🔊 שמע שוב
            </button>
          </div>
        )}
        <QuizAnswerGrid
          choices={choices}
          correctValue={correctLabel}
          // Stop reading the question once the child answers, so the wrong-answer
          // phrase (spoken without interrupt) isn't dropped behind it.
          onSelect={speakText ? (choice) => { cancelSpeech(); onSelect(choice); } : onSelect}
          theme={theme}
          cols={cols}
          renderChoice={renderChoice}
        />
        <QuizFeedback
          correctLabel={correctLabel}
          theme={theme}
          correctMsg={correctMsg}
          wrongMsg={wrongMsg}
          funFact={funFact}
        />
      </div>
    </div>
  );
}
