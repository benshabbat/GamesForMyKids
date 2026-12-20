"use client";

import Link from 'next/link';
import { useFeaturedGameStore } from '@/lib/stores/featuredGameStore';

export default function FeaturedGameCallToAction() {
  const featuredGame = useFeaturedGameStore((s) => s.featuredGame);

  if (!featuredGame) return null;

  return (
    <Link href={featuredGame.href} className="mt-4 md:mt-8 block text-center cursor-pointer">
      <div className="inline-block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-full font-bold text-sm md:text-base hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 hover:shadow-xl transition-[transform,box-shadow] duration-300 transform hover:scale-105 border border-white/20 shadow-lg backdrop-blur-sm">
        <span className="hidden sm:inline">💡 לא בטוחים איזה משחק לבחור? התחילו עם המשחק המומלץ!</span>
        <span className="sm:hidden">💡 התחילו עם המשחק המומלץ!</span>
      </div>
    </Link>
  );
}
