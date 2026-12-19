export interface SimplePuzzle {
  id: number;
  name: string;
  /** The name with niqqud, for TTS only. */
  nameNikud?: string;
  emoji: string;
  color: string;
  imageUrl: string;
  gridSize: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

// פאזלים פשוטים עם תמונות שמחולקות לחלקים
export const SIMPLE_PUZZLES: SimplePuzzle[] = [
  {
    id: 1,
    name: "שועל חמוד עם יו-יו",
    nameNikud: "שׁוּעָל חָמוּד עִם יוֹ-יוֹ",
    emoji: "🦊",
    color: "#FF8C00",
    imageUrl: "/images/Fox with Yo-Yo.webp",
    gridSize: 4, // 2x2
    difficulty: "easy"
  },
  {
    id: 2,
    name: "שועל מגניב",
    nameNikud: "שׁוּעָל מַגְנִיב",
    emoji: "🦊",
    color: "#FF6347",
    imageUrl: "/images/Cool Fox Character.webp",
    gridSize: 4, // 2x2
    difficulty: "easy"
  },
  {
    id: 3,
    name: "חיות חמודות עם קשת בענן",
    nameNikud: "חַיּוֹת חֲמוּדוֹת עִם קֶשֶׁת בֶּעָנָן",
    emoji: "🌈",
    color: "#FF69B4",
    imageUrl: "/images/Cute Animals with Rainbow.webp",
    gridSize: 9, // 3x3
    difficulty: "medium"
  },
  {
    id: 4,
    name: "חברים יפים ביער",
    nameNikud: "חֲבֵרִים יָפִים בַּיַּעַר",
    emoji: "🌲",
    color: "#32CD32",
    imageUrl: "/images/Happy Forest Friends.webp",
    gridSize: 9, // 3x3
    difficulty: "medium"
  },
  {
    id: 5,
    name: "משחקים בחוץ",
    nameNikud: "מְשַׂחֲקִים בַּחוּץ",
    emoji: "🎈",
    color: "#87CEEB",
    imageUrl: "/images/Playing Outdoors.webp",
    gridSize: 16, // 4x4
    difficulty: "hard"
  },
  {
    id: 6,
    name: "נסיכה עם צבי ביער",
    nameNikud: "נְסִיכָה עִם צְבִי בַּיַּעַר",
    emoji: "👸",
    color: "#DDA0DD",
    imageUrl: "/images/Princess with Deer.webp",
    gridSize: 16, // 4x4
    difficulty: "hard"
  },
  {
    id: 7,
    name: "מסיבה ביער",
    nameNikud: "מְסִיבָּה בַּיַּעַר",
    emoji: "🎉",
    color: "#FFD700",
    imageUrl: "/images/Forest Party.webp",
    gridSize: 9, // 3x3
    difficulty: "medium"
  },
  {
    id: 8,
    name: "ארץ הפטריות הקסומה",
    nameNikud: "אֶרֶץ הַפִּטְרִיּוֹת הַקְּסוּמָה",
    emoji: "🍄",
    color: "#FF1493",
    imageUrl: "/images/Magical Mushroom Land.webp",
    gridSize: 16, // 4x4
    difficulty: "hard"
  },
  {
    id: 9,
    name: "נסיכה ביער הקסום",
    nameNikud: "נְסִיכָה בַּיַּעַר הַקָּסוּם",
    emoji: "🏰",
    color: "#9370DB",
    imageUrl: "/images/Princess in Magical Forest.webp",
    gridSize: 9, // 3x3
    difficulty: "medium"
  }
];
