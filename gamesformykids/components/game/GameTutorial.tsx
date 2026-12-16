'use client';
import { useStepTutorial } from '@/hooks/shared/ui/useStepTutorial';
import StepDialog, { type TutorialStep } from '@/components/shared/overlays/StepDialog';

export type { TutorialStep };

interface Props {
  steps: TutorialStep[];
  storageKey: string;
}

/** First-visit "how to play" walkthrough for a game; shown once per `storageKey`. */
export function GameTutorial({ steps, storageKey }: Props) {
  const { step, visible, next, prev, close } = useStepTutorial(storageKey, steps.length);

  if (!visible) return null;

  return (
    <StepDialog
      steps={steps}
      step={step}
      onNext={next}
      onPrev={prev}
      onSkip={close}
      ariaLabel="הדרכה"
      finishLabel="🎮 הבנתי!"
      skipLabel="דלג על ההדרכה"
    />
  );
}
