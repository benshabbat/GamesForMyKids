'use client';

import { useState } from "react";
import { testSpeech } from "@/lib/utils/speech/enhancedSpeechUtils";

export default function ButtonCheckAudio({ hintClassName = "text-gray-600" }: { hintClassName?: string }) {
  const [audioError, setAudioError] = useState(false);

  const handleTestSpeech = async () => {
    setAudioError(false);
    const success = await testSpeech();
    if (!success) setAudioError(true);
  };

  return (
    <div className="mb-8">
      <button
        onClick={handleTestSpeech}
        className="block w-full max-w-xs mx-auto min-h-11 px-6 py-2.5 cursor-pointer bg-white text-blue-700 border-2 border-blue-600 rounded-full text-lg font-bold hover:bg-blue-50 transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-blue-300 focus-visible:outline-none"
      >
        🎤 בדיקת שמע
      </button>
      <p className={`text-sm mt-2 ${hintClassName}`}>
        לחץ לבדיקה אם אתה שומע &quot;בדיקה&quot;
      </p>
      {audioError && (
        <p className="text-amber-700 text-sm mt-2 text-center font-medium">
          ⚠️ בעיה בשמע — נסה לרענן את הדף או דפדפן אחר
        </p>
      )}
    </div>
  );
}
