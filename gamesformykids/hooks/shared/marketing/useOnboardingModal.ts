'use client';
import { useStepTutorial } from '@/hooks/shared/ui/useStepTutorial';

const ONBOARDED_KEY = 'gfk_onboarded';

/** The site-wide welcome tour, shown once per device. */
export function useOnboardingModal(totalSteps: number) {
  return useStepTutorial(ONBOARDED_KEY, totalSteps);
}
