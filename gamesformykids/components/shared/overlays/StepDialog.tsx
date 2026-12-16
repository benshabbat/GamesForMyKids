export interface TutorialStep {
  emoji: string;
  title: string;
  body: string;
}

const VARIANTS = {
  indigo: {
    overlay: 'z-50',
    dotActive: 'bg-indigo-600',
    nextButton: 'bg-indigo-600 hover:bg-indigo-700 transition-colors',
    skipButton: 'underline w-full',
  },
  purple: {
    overlay: 'z-100',
    dotActive: 'bg-purple-600',
    nextButton: 'bg-purple-600 hover:bg-purple-700 active:scale-95 transition-[transform,background-color]',
    skipButton: 'transition-colors',
  },
} as const;

interface StepDialogProps {
  steps: TutorialStep[];
  step: number;
  onNext: () => void;
  onPrev: () => void;
  onSkip: () => void;
  ariaLabel: string;
  /** Label of the "next" button on the last step. */
  finishLabel: string;
  skipLabel: string;
  variant?: keyof typeof VARIANTS;
}

/** Presentational multi-step intro dialog: one step's emoji/title/body, progress dots, back/next and skip. */
export default function StepDialog({
  steps, step, onNext, onPrev, onSkip, ariaLabel, finishLabel, skipLabel, variant = 'indigo',
}: StepDialogProps) {
  const current = steps[step];
  if (!current) return null;
  const v = VARIANTS[variant];
  const isLastStep = step >= steps.length - 1;

  return (
    <div
      className={`fixed inset-0 ${v.overlay} flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm`}
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
    >
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center">
        <div className="text-6xl mb-4">{current.emoji}</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">{current.title}</h2>
        <p className="text-gray-600 leading-relaxed mb-6">{current.body}</p>

        <div className="flex justify-center gap-2 mb-6">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${i === step ? v.dotActive : 'bg-gray-200'}`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          {step > 0 && (
            <button
              onClick={onPrev}
              className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-500 font-semibold hover:bg-gray-50 transition-colors"
            >
              ← אחורה
            </button>
          )}
          <button
            onClick={onNext}
            className={`flex-1 py-3 rounded-2xl text-white font-bold ${v.nextButton}`}
          >
            {isLastStep ? finishLabel : 'הבא ←'}
          </button>
        </div>

        <button
          onClick={onSkip}
          className={`mt-3 text-sm text-gray-500 hover:text-gray-700 ${v.skipButton}`}
        >
          {skipLabel}
        </button>
      </div>
    </div>
  );
}
