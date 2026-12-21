type GenderQuestion = {
  id: number;
  question: string;
  answer: string;
  emoji: string;
  wrongOptions: [string, string, string];
};

export const GENDER_QUESTIONS: GenderQuestion[] = [
  { id: 1,  question: "ילד — זכר או נקבה?",        answer: "זכר",   emoji: "👦", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 2,  question: "ילדה — זכר או נקבה?",       answer: "נקבה",  emoji: "👧", wrongOptions: ["זכר",   "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 3,  question: "כלב — זכר או נקבה?",        answer: "זכר",   emoji: "🐕", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 4,  question: "חתולה — זכר או נקבה?",      answer: "נקבה",  emoji: "🐱", wrongOptions: ["זכר",   "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 5,  question: "ספר — זכר או נקבה?",        answer: "זכר",   emoji: "📚", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 6,  question: "שמלה — זכר או נקבה?",       answer: "נקבה",  emoji: "👗", wrongOptions: ["זכר",   "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 7,  question: "כסא — זכר או נקבה?",        answer: "זכר",   emoji: "🪑", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 8,  question: "מנורה — זכר או נקבה?",      answer: "נקבה",  emoji: "💡", wrongOptions: ["זכר",   "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 9,  question: "בית — זכר או נקבה?",        answer: "זכר",   emoji: "🏠", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 10, question: "כדור — זכר או נקבה?",       answer: "זכר",   emoji: "⚽", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 11, question: "תפוח — זכר או נקבה?",       answer: "זכר",   emoji: "🍎", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 12, question: "עוגה — זכר או נקבה?",       answer: "נקבה",  emoji: "🎂", wrongOptions: ["זכר",   "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 13, question: "אריה — זכר או נקבה?",       answer: "זכר",   emoji: "🦁", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 14, question: "פרפר — זכר או נקבה?",       answer: "זכר",   emoji: "🦋", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 15, question: "ציפור — זכר או נקבה?",      answer: "נקבה",  emoji: "🐦", wrongOptions: ["זכר",   "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 16, question: "עיר — זכר או נקבה?",        answer: "נקבה",  emoji: "🏙️", wrongOptions: ["זכר",   "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 17, question: "ים — זכר או נקבה?",         answer: "זכר",   emoji: "🌊", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 18, question: "ירח — זכר או נקבה?",        answer: "זכר",   emoji: "🌙", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 19, question: "מכונית — זכר או נקבה?",     answer: "נקבה",  emoji: "🚗", wrongOptions: ["זכר",   "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 20, question: "עץ — זכר או נקבה?",         answer: "זכר",   emoji: "🌳", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 21, question: "פרח — זכר או נקבה?",        answer: "זכר",   emoji: "🌸", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 22, question: "דלת — זכר או נקבה?",        answer: "נקבה",  emoji: "🚪", wrongOptions: ["זכר",   "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 23, question: "כוכב — זכר או נקבה?",       answer: "זכר",   emoji: "⭐", wrongOptions: ["נקבה",  "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
  { id: 24, question: "מיטה — זכר או נקבה?",       answer: "נקבה",  emoji: "🛏️", wrongOptions: ["זכר",   "גם זכר וגם נקבה", "לא זכר ולא נקבה"] },
];
