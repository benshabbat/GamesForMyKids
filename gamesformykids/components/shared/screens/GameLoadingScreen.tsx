"use client";

import { GameLoadingProps } from "@/lib/types";

/**
 * Full-screen loader. With a `title` it doubles as the game's intro card: the game
 * pages put it in the server HTML, so a child sees which game is coming (and what
 * it's about) from the first paint instead of a blank screen while the game loads.
 */
export default function GameLoadingScreen({
  message = "טוען משחק מדהים...",
  progress,
  emoji = "🎮",
  title,
  description,
}: GameLoadingProps = {}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 p-6" dir="rtl">
      <div className="text-center max-w-md">
        <div className="text-9xl leading-none mb-6 motion-safe:animate-bounce" aria-hidden="true">{emoji}</div>
        {title ? (
          <>
            <h1 className="text-4xl font-black text-gray-800 mb-3">{title}</h1>
            {description && <p className="text-xl text-gray-700 mb-6">{description}</p>}
            <p className="text-base font-semibold text-gray-600 mb-3">{message}</p>
          </>
        ) : (
          <h2 className="text-3xl font-bold text-gray-700 mb-2">{message}</h2>
        )}
        <div className="w-20 h-2 bg-gray-200 rounded-full mx-auto">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"
            style={{ width: progress ? `${progress}%` : '100%' }}
          ></div>
        </div>
      </div>
    </div>
  );
}
