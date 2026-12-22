export interface HowToPlayStep {
  icon: string;
  text: string;
}

interface HowToPlayProps {
  steps: readonly HowToPlayStep[];
  /** Panel tint, e.g. "bg-green-50". */
  className?: string | undefined;
}

/** "איך משחקים?" panel inside a start-screen card: one line per step, its icon first. */
export function HowToPlay({ steps, className = 'bg-gray-50' }: HowToPlayProps) {
  if (steps.length === 0) return null;
  return (
    <div className={`rounded-2xl p-4 mb-4 text-right text-sm dark:bg-gray-700/60 ${className}`}>
      <h2 className="font-bold text-gray-800 dark:text-gray-100 mb-2">איך משחקים?</h2>
      <ol className="space-y-1.5 text-gray-700 dark:text-gray-200">
        {steps.map((step, i) => (
          <li key={i} className="flex items-start gap-2">
            <span aria-hidden="true" className="text-lg leading-6 shrink-0">{step.icon}</span>
            <span className="leading-6 text-pretty">{step.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
