import type { ChildProfile } from '@/lib/stores/childProfileStore';

interface ProfileBubbleProps {
  profile: ChildProfile | null;
  isActive: boolean;
  isManaging: boolean;
  onClick: () => void;
  onDelete?: () => void;
}

export default function ProfileBubble({ profile, isActive, isManaging, onClick, onDelete }: ProfileBubbleProps) {
  const emoji = profile?.emoji ?? '👨‍👩‍👧';
  const name = profile?.name ?? 'הכל';

  return (
    <div className="relative flex flex-col items-center gap-1 shrink-0">
      <button
        onClick={onClick}
        className={`w-12 h-12 rounded-full text-2xl flex items-center justify-center transition-[transform,box-shadow,ring-color] active:scale-90 ${
          isActive
            ? 'ring-4 ring-purple-500 ring-offset-2 ring-offset-white dark:ring-offset-gray-900 scale-110 shadow-md'
            : 'ring-2 ring-gray-200 dark:ring-gray-600 hover:ring-purple-300'
        } bg-white dark:bg-gray-700 shadow`}
        aria-label={`עבור לפרופיל ${name}`}
        aria-pressed={isActive}
      >
        {emoji}
      </button>
      <span className={`text-xs font-medium truncate max-w-14 text-center ${isActive ? 'text-purple-700 dark:text-purple-400' : 'text-gray-600 dark:text-gray-400'}`}>
        {name}
      </span>
      {isManaging && onDelete && (
        // 28px badge inside a 44px hit area; deleting asks first, since a stray tap
        // used to wipe a child's profile with no way back.
        <button
          type="button"
          onClick={() => {
            if (window.confirm(`למחוק את הפרופיל של ${name}?`)) onDelete();
          }}
          className="absolute -top-3 -left-3 w-11 h-11 flex items-center justify-center group"
          aria-label={`מחק פרופיל ${name}`}
        >
          <span className="w-7 h-7 bg-red-600 text-white rounded-full text-base leading-none flex items-center justify-center shadow group-hover:bg-red-700 group-active:scale-90" aria-hidden="true">
            ×
          </span>
        </button>
      )}
    </div>
  );
}
