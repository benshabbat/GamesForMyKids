'use client';
import GameResultCard from '@/components/game/shared/GameResultCard';
import type { StoryTemplate } from '@/lib/quiz/data/storyBuilderData';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';

interface Props {
  story: StoryTemplate;
  completedStory: string;
  /** Voweled text for TTS; falls back to completedStory. */
  spokenStory?: string | null;
  onRestart: () => void;
}

export default function StoryBuilderResult({ story, completedStory, spokenStory, onRestart }: Props) {
  return (
    <GameResultCard
      variant="plain"
      emoji="🎉"
      title={`${story.emoji} ${story.title}`}
      bgClass="bg-linear-to-br from-yellow-100 to-pink-100"
      classes={{
        root: 'min-h-screen flex items-center justify-center p-4',
        card: 'bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 flex flex-col items-center gap-5 text-center',
        emoji: 'text-5xl',
        title: 'text-2xl font-black text-gray-800',
        body: '',
        actions: 'flex flex-col gap-3 w-full',
      }}
      actions={[
        { label: '🔊 קרא את הסיפור!', onClick: () => speakHebrew(spokenStory ?? completedStory, { interrupt: true }), className: 'w-full py-3 bg-amber-400 hover:bg-amber-500 text-white font-black text-lg rounded-2xl transition-colors' },
        { label: '📖 סיפור חדש!', onClick: onRestart, className: 'w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg rounded-2xl transition-colors' },
      ]}
    >
      <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-5 w-full text-lg leading-relaxed font-medium text-gray-800 text-start" dir="rtl">
        {completedStory}
      </div>
    </GameResultCard>
  );
}
