'use client';
import { useRef } from 'react';
import { usePuppetStore } from './puppetStore';
import { CharacterPicker, SettingPicker, PICK_STEP_LABELS } from './components/CharacterPicker';
import PuppetStage from './components/PuppetStage';
import PuppetQuestion from './components/PuppetQuestion';
import { resolveText } from './data/storyTemplates';
import MenuScreen from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const GRADIENT = 'from-fuchsia-50 via-violet-100 to-violet-200';
/**
 * An answer swaps in the next question's buttons right under the child's finger, so a tap this
 * soon after the previous answer is the second half of a double tap — it must not answer the
 * next question too.
 */
const ANSWER_GUARD_MS = 400;

export default function PuppetClient() {
  const {
    phase, pickStep, char1, char2, setting, template,
    panelIndex, questionIndex, correctAnswers, lastAnswer,
    pickChar1, pickChar2, pickSetting, nextPanel, answerQuestion, restart,
  } = usePuppetStore();

  const lastAnswerAtRef = useRef(0);
  const onAnswer = (originalIndex: number) => {
    const now = Date.now();
    if (now - lastAnswerAtRef.current < ANSWER_GUARD_MS) return;
    lastAnswerAtRef.current = now;
    answerQuestion(originalIndex);
  };
  // The last answer brings up the result card, whose button sits under the same finger.
  const onRestart = () => {
    if (Date.now() - lastAnswerAtRef.current < ANSWER_GUARD_MS) return;
    restart();
  };

  const feedback = lastAnswer && char1 && char2 && setting ? (
    <p
      role="status"
      dir="rtl"
      className={`w-full max-w-sm text-center font-bold rounded-xl px-3 py-2 ${lastAnswer.correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
    >
      {lastAnswer.correct
        ? '✅ נכון! כל הכבוד!'
        : `❌ לא נכון. התשובה הנכונה: ${resolveText(lastAnswer.rightOption, char1, char2, setting)}`}
    </p>
  ) : null;

  if (phase === 'picking') {
    return (
      <MenuScreen
        emoji="🎭"
        title="תיאטרון בובות"
        description={PICK_STEP_LABELS[pickStep]}
        gradientClass={GRADIENT}
        titleColor="text-purple-800 dark:text-purple-300"
        descriptionColor="font-bold text-purple-700 dark:text-purple-300"
      >
        {pickStep === 0 && <CharacterPicker step={0} onPick={pickChar1} />}
        {pickStep === 1 && <CharacterPicker step={1} excludeId={char1?.id} onPick={pickChar2} />}
        {pickStep === 2 && <SettingPicker onPick={pickSetting} />}
      </MenuScreen>
    );
  }

  if (phase === 'result' && template) {
    const total = template.questions.length;
    const allCorrect = correctAnswers === total;
    return (
      <GameResultCard
        emoji={allCorrect ? '🌟' : correctAnswers >= 2 ? '👏' : '💪'}
        title={allCorrect ? 'מעולה! ענית נכון על הכל!' : `ענית נכון על ${correctAnswers} מתוך ${total}`}
        gradientClass={GRADIENT}
        buttonClass="from-purple-500 to-violet-600"
        onRestart={onRestart}
        restartLabel="סיפור חדש"
        celebrate={correctAnswers > 0}
      >
        <div className="flex flex-col items-center gap-3">
          {feedback}
          <div className="flex gap-2 text-3xl">
            {char1?.emoji}{char2?.emoji}{template.themeEmoji}
          </div>
          <p className="text-purple-600 dark:text-purple-300 font-semibold">נושא הסיפור: {template.theme}</p>
        </div>
      </GameResultCard>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 gap-4"
      style={{ background: 'linear-gradient(135deg, #fdf4ff 0%, #ede9fe 50%, #ddd6fe 100%)' }}
    >
      <h1 className="text-3xl font-bold text-purple-800" dir="rtl">🎭 תיאטרון בובות</h1>

      {/* ─── Story phase ─── */}
      {phase === 'story' && template && char1 && char2 && setting && (
        <PuppetStage
          template={template}
          panelIndex={panelIndex}
          char1={char1}
          char2={char2}
          setting={setting}
          onNext={nextPanel}
        />
      )}

      {/* ─── Quiz phase ─── */}
      {phase === 'quiz' && feedback}
      {phase === 'quiz' && template && char1 && char2 && setting && (() => {
        const q = template.questions[questionIndex];
        if (!q) return null;
        return (
          <PuppetQuestion
            key={questionIndex}
            question={q}
            questionNum={questionIndex + 1}
            total={template.questions.length}
            char1={char1}
            char2={char2}
            setting={setting}
            onAnswer={onAnswer}
          />
        );
      })()}
    </div>
  );
}
