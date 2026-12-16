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
      <span className={`text-xs font-medium truncate max-w-14 text-center ${isActive ? 'text-purple-600 dark:text-purple-400' : 'text-gray-500 dark:text-gray-400'}`}>
        {name}
      </span>
      {isManaging && onDelete && (
        <button
          onClick={onDelete}
          className="absolute -top-1 -left-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center shadow hover:bg-red-600 active:scale-90"
          aria-label={`מחק פרופיל ${name}`}
        >
          ×
        </button>
      )}
    </div>
  );
}
