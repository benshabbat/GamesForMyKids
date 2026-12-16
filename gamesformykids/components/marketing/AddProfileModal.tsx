'use client';

import { useState, useRef, useEffect } from 'react';
import { AVATAR_LIST } from '@/hooks/shared/user/useAvatarEmoji';

export default function AddProfileModal({ onAdd, onClose }: { onAdd: (name: string, emoji: string) => void; onClose: () => void }) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState(AVATAR_LIST[0]!);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim(), emoji);
      onClose();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40"
      onClick={onClose}
      dir="rtl"
    >
      <div
        className="w-full sm:max-w-sm bg-white dark:bg-gray-800 rounded-t-3xl sm:rounded-2xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4">הוסף פרופיל ילד</h2>
        <form onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            placeholder="שם הילד"
            aria-label="שם הילד"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={20}
            className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-2 mb-4 text-start bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">בחר אייקון</p>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mb-5">
            {AVATAR_LIST.map((av) => (
              <button
                key={av}
                type="button"
                onClick={() => setEmoji(av)}
                className={`text-2xl p-1 rounded-xl transition-transform active:scale-90 ${
                  emoji === av
                    ? 'ring-2 ring-purple-500 bg-purple-50 dark:bg-purple-900'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {av}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={!name.trim()}
              className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white font-bold py-2.5 rounded-xl transition-colors"
            >
              הוסף
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-bold py-2.5 rounded-xl transition-colors"
            >
              ביטול
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
