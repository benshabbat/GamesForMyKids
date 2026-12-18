'use client';

import MenuScreenLayout, { type MenuHeaderProps } from './MenuScreenLayout';

interface Props<T extends string> extends MenuHeaderProps {
  topics: readonly T[];
  topicEmoji: (topic: T) => string;
  topicClassName: string;
  allLabel: string;
  allButtonClassName: string;
  onStart: (topic: T | 'all') => void;
}

export default function QuizTopicMenuScreen<T extends string>({
  topics,
  topicEmoji,
  topicClassName,
  allLabel,
  allButtonClassName,
  onStart,
  ...header
}: Props<T>) {
  return (
    <MenuScreenLayout {...header}>
      <button
        onClick={() => onStart('all')}
        className={`w-full mb-5 p-5 rounded-2xl text-white font-bold text-xl shadow-lg hover:scale-105 active:scale-95 transition-transform bg-gradient-to-l ${allButtonClassName}`}
      >
        {allLabel}
      </button>
      <div className="grid grid-cols-2 gap-3">
        {topics.map(t => (
          <button
            key={t}
            onClick={() => onStart(t)}
            className={`p-4 rounded-2xl font-bold text-start shadow-md hover:scale-105 active:scale-95 transition-transform ${topicClassName}`}
          >
            <div className="text-3xl mb-1">{topicEmoji(t)}</div>
            <div>{t}</div>
          </button>
        ))}
      </div>
    </MenuScreenLayout>
  );
}
