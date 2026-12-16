'use client';

import { useOnboardingModal } from '@/hooks/shared/marketing/useOnboardingModal';
import StepDialog from '@/components/shared/overlays/StepDialog';

const STEPS = [
  {
    emoji: '👋',
    title: 'ברוכים הבאים!',
    body: 'כאן תמצאו עשרות משחקים חינוכיים בעברית לילדים. בחרו קטגוריה ולחצו על משחק כדי להתחיל!',
  },
  {
    emoji: '🎮',
    title: 'איך משחקים?',
    body: 'האפליקציה תאמר מילה בקול. הקשיבו טוב ולחצו על הכרטיס הנכון מבין האפשרויות.',
  },
  {
    emoji: '🏆',
    title: 'קבלו ניקוד!',
    body: 'על כל תשובה נכונה תקבלו נקודות. נסו לשבור את השיא שלכם! שחקו כמה שתרצו — הכל בחינם.',
  },
];

export default function OnboardingModal() {
  const { step, visible, next, prev, close } = useOnboardingModal(STEPS.length);

  if (!visible) return null;

  return (
    <StepDialog
      steps={STEPS}
      step={step}
      onNext={next}
      onPrev={prev}
      onSkip={close}
      ariaLabel="ברוכים הבאים"
      finishLabel="✓ בואו נשחק!"
      skipLabel="דלג"
      variant="purple"
    />
  );
}
