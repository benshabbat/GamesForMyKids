"use client";

import dynamic from 'next/dynamic';
import { FeaturedGameSkeleton } from './FeaturedGameSection';

// Dynamic import without SSR for the problematic component
const FeaturedGameContent = dynamic(() => import('./FeaturedGameContent'), {
  ssr: false,
  loading: () => <FeaturedGameSkeleton />,
});

export default function ClientOnlyFeaturedGame() {
  return <FeaturedGameContent />;
}
