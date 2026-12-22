'use client';
import { CHARACTERS, SETTINGS, type Character, type Setting } from '../data/storyTemplates';

/** Heading of each picking step (shown as the menu card's description). */
export const PICK_STEP_LABELS = ['בחר דמות ראשונה', 'בחר דמות שנייה', 'בחר מיקום'] as const;

const OPTION = 'bg-purple-50 dark:bg-gray-700 border-2 border-purple-100 dark:border-gray-600 rounded-2xl shadow-sm hover:bg-purple-100 dark:hover:bg-gray-600 transition active:scale-95';

interface PickCharProps {
  step: 0 | 1;
  excludeId?: string | undefined;
  onPick: (c: Character) => void;
}

export function CharacterPicker({ step, excludeId, onPick }: PickCharProps) {
  const available = step === 0 ? CHARACTERS : CHARACTERS.filter(c => c.id !== excludeId);
  return (
    <div className="grid grid-cols-4 gap-2" dir="rtl">
      {available.map(c => (
        <button
          key={c.id}
          onClick={() => onPick(c)}
          className={`flex flex-col items-center gap-1 p-2 ${OPTION}`}
        >
          <span className="text-4xl">{c.emoji}</span>
          <span className="text-xs font-bold text-gray-700 dark:text-gray-200">{c.name}</span>
        </button>
      ))}
    </div>
  );
}

interface PickSettingProps {
  onPick: (s: Setting) => void;
}

export function SettingPicker({ onPick }: PickSettingProps) {
  return (
    <div className="flex flex-col gap-3 w-full" dir="rtl">
      {SETTINGS.map(s => (
        <button
          key={s.id}
          onClick={() => onPick(s)}
          className={`flex items-center gap-3 px-5 py-4 text-start ${OPTION}`}
        >
          <span className="text-4xl">{s.emoji}</span>
          <span className="text-lg font-bold text-gray-800 dark:text-gray-100">{s.name}</span>
        </button>
      ))}
    </div>
  );
}
