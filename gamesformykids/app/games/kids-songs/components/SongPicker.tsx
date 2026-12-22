'use client';
import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import { SONGS, type SongData } from '../data/songs';

interface Props {
  onSelect: (song: SongData) => void;
}

export default function SongPicker({ onSelect }: Props) {
  return (
    <MenuScreen
      emoji="🎵"
      title="שירי ילדים"
      description="בחר שיר, האזן ולמד!"
      gradientClass="from-purple-100 to-pink-100"
      titleColor="text-purple-800 dark:text-purple-300"
    >
      <MenuOptions
        items={SONGS}
        onSelect={(song) => onSelect(song)}
        getKey={(song) => song.id}
        className="grid grid-cols-2 gap-3"
        itemClassName={(song) => `bg-gradient-to-br ${song.color} text-white rounded-2xl p-4 shadow-lg hover:scale-105 active:scale-95 transition-transform text-center`}
        renderItem={(song) => (
          <>
            <div className="text-4xl mb-2">{song.emoji}</div>
            <div className="text-lg font-bold">{song.title}</div>
          </>
        )}
      />
    </MenuScreen>
  );
}
