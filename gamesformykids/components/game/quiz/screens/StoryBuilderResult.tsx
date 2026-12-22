'use client';
import { useEffect } from 'react';
import GameResultCard from '@/components/game/shared/GameResultCard';
import type { StoryTemplate } from '@/lib/quiz/data/storyBuilderData';
import { speakHebrew, cancelSpeech } from '@/lib/utils/speech/enhancedSpeechUtils';

interface Props {
  story: StoryTemplate;
  completedStory: string;
  /** Voweled text for TTS; falls back to completedStory. */
  spokenStory?: string | null;
  onRestart: () => void;
}

export default function StoryBuilderResult({ story, completedStory, spokenStory, onRestart }: Props) {
  // The story takes several sentences to read: stop it on "סיפור חדש" and when leaving the game,
  // or it goes on over the next story's blanks or another page.
  useEffect(() => cancelSpeech, []);

  return (
    <GameResultCard
      emoji="🎉"
      title={`${story.emoji} ${story.title}`}
      gradientClass="from-yellow-100 to-pink-100"
      classes={{ actions: 'flex flex-col gap-3' }}
      actions={[
        { label: '🔊 קרא את הסיפור!', onClick: () => speakHebrew(spokenStory ?? completedStory, { interrupt: true }), className: 'w-full py-3 bg-amber-400 hover:bg-amber-500 text-white font-black text-lg rounded-2xl transition-colors' },
        { label: '📖 סיפור חדש!', onClick: onRestart, className: 'w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg rounded-2xl transition-colors' },
      ]}
    >
      <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4 text-lg leading-relaxed font-medium text-gray-800 text-start" dir="rtl">
        {completedStory}
      </div>
    </GameResultCard>
  );
}
