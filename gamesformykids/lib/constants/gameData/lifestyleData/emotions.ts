import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const EMOTION_CONSTANTS: Record<string, BaseGameItem> = {
  HAPPY: { name: "happy", hebrew: "שמח", hebrewNikud: "שָׂמֵחַ", english: "Happy", emoji: "😊", color: "bg-gradient-to-br from-yellow-400 to-yellow-600", plural: "שמחים" },
  SAD: { name: "sad", hebrew: "עצוב", hebrewNikud: "עָצוּב", english: "Sad", emoji: "😢", color: "bg-gradient-to-br from-blue-400 to-blue-600", plural: "עצובים" },
  ANGRY: { name: "angry", hebrew: "כועס", hebrewNikud: "כּוֹעֵס", english: "Angry", emoji: "😠", color: "bg-gradient-to-br from-red-400 to-red-600", plural: "כועסים" },
  SURPRISED: { name: "surprised", hebrew: "מופתע", hebrewNikud: "מֻפְתָּע", english: "Surprised", emoji: "😲", color: "bg-gradient-to-br from-orange-400 to-orange-600", plural: "מופתעים" },
  SCARED: { name: "scared", hebrew: "מפוחד", hebrewNikud: "מְפֻחָד", english: "Scared", emoji: "😨", color: "bg-gradient-to-br from-purple-400 to-purple-600", plural: "מפוחדים" },
  EXCITED: { name: "excited", hebrew: "נרגש", hebrewNikud: "נִרְגָּשׁ", english: "Excited", emoji: "🤩", color: "bg-gradient-to-br from-pink-400 to-pink-600", plural: "נרגשים" },
  TIRED: { name: "tired", hebrew: "עייף", hebrewNikud: "עָיֵף", english: "Tired", emoji: "😴", color: "bg-gradient-to-br from-gray-400 to-gray-600", plural: "עייפים" },
  CONFUSED: { name: "confused", hebrew: "מבולבל", hebrewNikud: "מְבֻלְבָּל", english: "Confused", emoji: "😕", color: "bg-gradient-to-br from-amber-400 to-amber-600", plural: "מבולבלים" },
  CALM: { name: "calm", hebrew: "רגוע", hebrewNikud: "רָגוּעַ", english: "Calm", emoji: "🧘", color: "bg-gradient-to-br from-green-400 to-green-600", plural: "רגועים" },
  LAUGHING: { name: "laughing", hebrew: "צוחק", hebrewNikud: "צוֹחֵק", english: "Laughing", emoji: "😂", color: "bg-gradient-to-br from-teal-400 to-teal-600", plural: "צוחקים" },
  LOVING: { name: "loving", hebrew: "אוהב", hebrewNikud: "אוֹהֵב", english: "Loving", emoji: "🥰", color: "bg-gradient-to-br from-pink-400 to-pink-600", plural: "אוהבים" },
};

export const ALL_EMOTIONS = createItemsList(EMOTION_CONSTANTS);
