'use client';

import { useChildProfileSwitcher } from '@/hooks/shared/user/useChildProfileSwitcher';
import AddProfileModal from './AddProfileModal';
import ProfileBubble from './ProfileBubble';

export default function ChildProfileSwitcher() {
  const {
    profiles, activeProfileId, isManaging, canAddProfile, showAdd,
    toggleManaging, openAdd, closeAdd, addProfile, removeProfile, selectProfile,
  } = useChildProfileSwitcher();

  if (profiles.length === 0 && !showAdd) {
    return (
      <div className="flex justify-center my-2" dir="rtl">
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-300 text-sm font-medium hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors"
        >
          <span>+</span>
          <span>הוסף פרופיל ילד</span>
        </button>
        {showAdd && (
          <AddProfileModal onAdd={addProfile} onClose={closeAdd} />
        )}
      </div>
    );
  }

  return (
    <>
      <div className="px-4 my-3" dir="rtl">
        <div className="flex items-center gap-1 mb-2">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">מי משחק עכשיו?</span>
          {profiles.length > 0 && (
            <button
              onClick={toggleManaging}
              className="me-auto text-xs text-purple-500 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
            >
              {isManaging ? 'סיים עריכה' : '✏️ ערוך'}
            </button>
          )}
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-1">
          {/* Default / parent bubble */}
          <ProfileBubble
            profile={null}
            isActive={activeProfileId === null}
            isManaging={false}
            onClick={() => selectProfile(null)}
          />
          {profiles.map((p) => (
            <ProfileBubble
              key={p.id}
              profile={p}
              isActive={p.id === activeProfileId}
              isManaging={isManaging}
              onClick={() => selectProfile(p.id)}
              onDelete={() => removeProfile(p.id)}
            />
          ))}
          {canAddProfile && (
            <div className="flex flex-col items-center gap-1 shrink-0">
              <button
                onClick={openAdd}
                className="w-12 h-12 rounded-full text-2xl flex items-center justify-center ring-2 ring-dashed ring-gray-300 dark:ring-gray-600 hover:ring-purple-400 bg-gray-50 dark:bg-gray-800 transition-[transform,ring-color] active:scale-90 text-gray-400 dark:text-gray-500"
                aria-label="הוסף פרופיל"
              >
                +
              </button>
              <span className="text-xs text-gray-400 dark:text-gray-500">הוסף</span>
            </div>
          )}
        </div>
      </div>
      {showAdd && (
        <AddProfileModal onAdd={addProfile} onClose={closeAdd} />
      )}
    </>
  );
}
