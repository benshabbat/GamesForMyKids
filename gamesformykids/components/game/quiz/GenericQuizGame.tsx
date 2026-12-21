'use client';

import { useGameTypeStore } from '@/lib/stores/gameTypeStore';
import { QUIZ_GAME_CONFIGS, type QuizGameConfig } from '@/lib/quiz/quizGameConfigs';
import { useGenericQuizGame } from '@/lib/quiz/useGenericQuizGame';
import { QuizGameShell } from './QuizGameShell';
import { QuizMenuScreen } from './QuizMenuScreen';
import { QuizQuestionShell } from './QuizQuestionShell';
import { QuizResultScreen } from './QuizResultScreen';
import type { GameType } from '@/lib/types/core/base';

export default function GenericQuizGame() {
  const gameType = useGameTypeStore(s => s.currentGameType);
  const config = gameType ? QUIZ_GAME_CONFIGS[gameType as GameType] : null;
  if (!config) return null;
  return <GenericQuizGameContent config={config} />;
}

/** What the question says aloud: the config's own text, else a plain `question` field. '' means silence. */
function getSpeakText(config: QuizGameConfig, q: unknown): string | undefined {
  if (config.speakText) return config.speakText(q) || undefined;
  if (typeof q === 'object' && q !== null && 'question' in q && typeof q.question === 'string') {
    return q.question || undefined;
  }
  return undefined;
}

/** A question's own `funFact` (continents, israel, nature, healthy-food), shown with the answer. */
function getFunFact(q: unknown): string | undefined {
  if (typeof q === 'object' && q !== null && 'funFact' in q && typeof q.funFact === 'string' && q.funFact) {
    return `💡 ${q.funFact}`;
  }
  return undefined;
}

function GenericQuizGameContent({ config }: { config: QuizGameConfig }) {
  const { current, choices, correctLabel, startGame, selectAnswer, restart } = useGenericQuizGame(config);
  return (
    <QuizGameShell
      menu={
        config.menuScreen
          ? config.menuScreen(startGame)
          : <QuizMenuScreen
              emoji={config.emoji} title={config.title} description={config.description}
              theme={config.theme} preview={config.preview} buttonLabel={config.buttonLabel}
              onStart={startGame}
            />
      }
      question={current && (
        <QuizQuestionShell
          theme={config.theme}
          choices={choices}
          correctLabel={correctLabel}
          onSelect={selectAnswer}
          correctMsg={config.correctMsg}
          wrongMsg={config.wrongMsg?.(current)}
          funFact={getFunFact(current)}
          speakText={getSpeakText(config, current)}
        >
          {config.renderQuestion(current)}
        </QuizQuestionShell>
      )}
      result={<QuizResultScreen onRestart={restart} theme={config.theme} />}
    />
  );
}
