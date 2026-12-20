"use client";

import Link from 'next/link';
import { Star, ArrowRight } from 'lucide-react';
import { useFeaturedGameContent } from './useFeaturedGameContent';
import GameIcon from '@/components/game/GameIcon';
import { FeaturedGameSection, FeaturedGameSkeleton } from './FeaturedGameSection';

const FeaturedGameContent = () => {
  const { featuredGame } = useFeaturedGameContent();

  // If no game yet, show loading
  if (!featuredGame) return <FeaturedGameSkeleton />;

  return (
    <FeaturedGameSection>
      <div className="absolute inset-0 bg-gradient-to-br from-orange-700 via-red-600 to-red-700 rounded-3xl blur-lg opacity-30 animate-pulse"></div>

      <div className="relative bg-gradient-to-br from-orange-700 via-red-600 to-red-700 rounded-3xl p-6 md:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative bg-white/20 rounded-2xl p-6 backdrop-blur-sm">
            <Link href={featuredGame.href} className="block" aria-label={featuredGame.title}>
              <div className="bg-white/80 rounded-xl p-4 hover:bg-white/90 transition-[background-color,transform] duration-200 hover:scale-105">
                <GameIcon
                  game={featuredGame}
                  emojiClassName="block text-6xl text-center"
                  iconClassName="w-16 h-16 text-gray-700 mx-auto"
                />
              </div>
            </Link>
          </div>

          <div className="flex-1 text-center md:text-start">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 drop-shadow-sm">
              {featuredGame.title}
            </h3>
            <p className="text-lg text-white mb-6 drop-shadow-sm">
              {featuredGame.description}
            </p>

            <Link
              href={featuredGame.href}
              className="inline-flex items-center gap-2 bg-white text-orange-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-[background-color,transform] duration-200 hover:scale-105 shadow-lg"
            >
              <Star className="w-5 h-5 fill-current" aria-hidden="true" />
              בואו נשחק!
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </FeaturedGameSection>
  );
};

export default FeaturedGameContent;