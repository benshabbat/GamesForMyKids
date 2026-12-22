import { shuffle } from '@/lib/utils';
import { QUESTIONS_PER_GAME } from '@/lib/quiz/constants';
import { MISPAR_BONDS_QUESTIONS } from '@/lib/quiz/data/mispar-bonds';
import { FRACTION_QUESTIONS } from '@/lib/quiz/data/fractions';
import { GEMATRIA_QUESTIONS } from '@/lib/quiz/data/gematria';
import { QUIZ_QUESTIONS, SHAPES_3D } from '@/lib/quiz/data/shapes-3d';
import { SKIP_COUNTING_QUESTIONS } from '@/lib/quiz/data/skip-counting';
import { VISUAL_ADDITION_QUESTIONS } from '@/lib/quiz/data/visual-addition';
import { MATH_STORY_QUESTIONS } from '@/lib/quiz/data/math-stories';
import { nameLoneLetters } from '@/lib/quiz/spokenLetters';
import FractionBar from '@/components/game/quiz/FractionBar';
import { Equation } from '@/components/game/shared/Equation';
import { defineConfig } from './types';

/** "2, 4, ___, 8" → "מה המספר החסר בין 4 לבין 8?"; a gap at the end → "2, 4, 6, מה המספר הבא?". */
function skipCountingSpeech(sequence: string): string {
  const parts = sequence.split(',').map(s => s.trim());
  const gap = parts.findIndex(p => p.includes('_'));
  if (gap > 0 && gap === parts.length - 1) return `${parts.slice(0, gap).join(', ')}, מה המספר הבא?`;
  const before = parts[gap - 1];
  const after = parts[gap + 1];
  return before && after ? `מה המספר החסר בין ${before} לבין ${after}?` : 'מה המספר החסר?';
}

export const gematriaConfig = defineConfig({
  gameType: 'gematria', emoji: 'א', title: 'גמטריה',
  description: 'למד את ערכי האותיות העבריות וחשב גמטריה!', theme: 'violet',
  buttonLabel: 'בואו נחשב!',
  preview: (
    <div className="grid grid-cols-2 gap-2">
      {['א = 1', 'י = 10', 'כ = 20', 'ק = 100'].map(s => (
        <div key={s} className="bg-violet-50 rounded-xl px-2 py-1.5 text-sm font-bold text-violet-700 text-center">{s}</div>
      ))}
    </div>
  ),
  questions: GEMATRIA_QUESTIONS, questionsPerGame: QUESTIONS_PER_GAME,
  getChoices: (q) => shuffle([q.answer, ...q.wrongOptions]),
  isCorrect: (c, q) => c === q.answer,
  getCorrectLabel: (q) => q.answer,
  wrongMsg: (q) => q.hint,
  // "מה ערך האות א?" is heard as "...האות אָלֶף?".
  speakText: (q) => nameLoneLetters(q.question),
  renderQuestion: (q) => (
    <>
      <div className="text-5xl mb-3 font-hebrew">{q.emoji}</div>
      <p className="text-gray-700 text-lg font-bold mb-1 text-center" dir="rtl">{q.question}</p>
      {q.type === 'letter' && (
        <p className="text-xs text-violet-600 mt-1">כל אות עברית שווה מספר מיוחד</p>
      )}
      {q.type === 'word' && (
        <p className="text-xs text-violet-600 mt-1">חבר את ערכי כל האותיות</p>
      )}
      {q.type === 'reverse' && (
        <p className="text-xs text-violet-600 mt-1">איזו אות מתאימה למספר זה?</p>
      )}
    </>
  ),
});

export const visualAdditionConfig = defineConfig({
  gameType: 'visual-addition', emoji: '➕', title: 'חיבור חזותי',
  description: 'ספור את האובייקטים וחבר אותם!', theme: 'green',
  preview: (
    <div className="grid grid-cols-2 gap-2">
      {['🐸 + 🐸🐸 = 3', '⭐⭐ + ⭐⭐ = 4', '🍎🍎🍎 + 🍎 = 4', '🎈🎈🎈 + 🎈🎈🎈 = 6'].map(s => (
        <div key={s} className="bg-green-50 rounded-xl px-2 py-1.5 text-xs font-medium text-green-700 text-center"><Equation>{s}</Equation></div>
      ))}
    </div>
  ),
  buttonLabel: '➕ בואו נספור!',
  questions: VISUAL_ADDITION_QUESTIONS, questionsPerGame: QUESTIONS_PER_GAME,
  getChoices: (q) => shuffle([q.answer, ...q.wrongOptions]),
  isCorrect: (c, q) => c === q.answer,
  getCorrectLabel: (q) => q.answer,
  renderQuestion: (q) => (
    <><p className="text-gray-600 text-sm mb-2">{'כמה סה"כ?'}</p>
      {/* Each group stays on one line, so a wrap never splits the emoji being counted. */}
      <p dir="ltr" className="text-3xl font-black text-green-700 flex flex-wrap justify-center gap-x-3 gap-y-1">
        {q.question.split(/\s*([+=])\s*/).filter(Boolean).map((part, i) => (
          <span key={i} className="whitespace-nowrap">{part}</span>
        ))}
      </p></>
  ),
  // The sum itself is drawn in emoji, which the speaker can't read: say only what to do.
  speakText: () => 'כמה יש בסך הכול?',
});

export const skipCountingConfig = defineConfig({
  gameType: 'skip-counting', emoji: '🔢', title: 'ספירה לפי קפיצות',
  description: 'ספור לפי 2, 5 ו-10 — מלא את המספר החסר!', theme: 'blue',
  questions: SKIP_COUNTING_QUESTIONS, questionsPerGame: QUESTIONS_PER_GAME,
  getChoices: (q) => shuffle([q.answer, ...q.wrongOptions]),
  isCorrect: (c, q) => c === q.answer,
  getCorrectLabel: (q) => q.answer,
  renderQuestion: (q) => (
    <><div className="text-4xl mb-3">{q.emoji}</div>
      <p className="text-gray-600 text-sm mb-2">מה המספר החסר?</p>
      <p className="text-2xl font-bold text-blue-700 mb-1">{q.question}</p></>
  ),
  speakText: (q) => skipCountingSpeech(q.question),
});

export const fractionsConfig = defineConfig({
  gameType: 'fractions', emoji: '🔢', title: 'שברים פשוטים',
  description: 'זהה את השבר לפי ייצוג ויזואלי!', theme: 'purple',
  preview: (
    <div>
      <p className="text-sm text-purple-600 font-semibold mb-2">לדוגמה — מה השבר הזה?</p>
      <FractionBar numerator={1} denominator={2} />
      <p className="text-purple-800 font-bold mt-1">חצי (1/2) ✓</p>
    </div>
  ),
  questions: FRACTION_QUESTIONS, questionsPerGame: QUESTIONS_PER_GAME,
  // All choices are written as fractions: the old mix (the answer in digits, the
  // wrong ones in words) and the big "1/2" above the bar gave the answer away.
  getChoices: (q) => shuffle([q.display, ...q.wrongDisplays]),
  isCorrect: (c, q) => c === q.display,
  getCorrectLabel: (q) => q.display,
  speakText: () => 'מה השבר הצבוע כאן?',
  renderQuestion: (q) => (
    <><p className="text-gray-700 text-lg font-medium mb-3">מה השבר הצבוע כאן?</p>
      <FractionBar numerator={q.numerator} denominator={q.denominator} /></>
  ),
});

export const shapes3dConfig = defineConfig({
  gameType: 'shapes-3d', emoji: '📦', title: 'גופים גיאומטריים',
  description: 'זהה גופים תלת-ממדיים!', theme: 'violet',
  questions: QUIZ_QUESTIONS, questionsPerGame: QUESTIONS_PER_GAME,
  getChoices: (q) => {
    const shape = SHAPES_3D.find(s => s.id === q.shapeId)!;
    return shuffle([q.answer, ...(q.wrongOptions ?? shape.wrongOptions)]);
  },
  isCorrect: (c, q) => c === q.answer,
  getCorrectLabel: (q) => q.answer,
  renderQuestion: (q) => {
    const shape = SHAPES_3D.find(s => s.id === q.shapeId);
    return (
      <><div className="text-5xl mb-3">{shape?.emoji}</div>
        <p className="text-gray-700 text-lg font-medium">{q.question}</p></>
    );
  },
});

export const misparBondsConfig = defineConfig({
  gameType: 'mispar-bonds', emoji: '🔢', title: 'קשרי מספרים',
  description: 'מה המספר החסר? בחר את השם העברי הנכון!', theme: 'green',
  buttonLabel: '🔢 בואו נחשב!',
  preview: (
    <div className="grid grid-cols-2 gap-2">
      {['1 + __ = 3', '__ + 3 = 7', '2 + __ = 5', '__ + 4 = 6'].map(s => (
        <div key={s} className="bg-green-50 rounded-xl px-2 py-1.5 text-sm font-bold text-green-700 text-center"><Equation>{s}</Equation></div>
      ))}
    </div>
  ),
  questions: MISPAR_BONDS_QUESTIONS, questionsPerGame: QUESTIONS_PER_GAME,
  getChoices: (q) => shuffle([q.answer, ...q.wrongOptions]),
  isCorrect: (c, q) => c === q.answer,
  getCorrectLabel: (q) => q.answer,
  renderQuestion: (q) => (
    <div className="w-full flex flex-col items-center gap-2">
      <div className="text-5xl">{q.emoji}</div>
      <p className="text-gray-600 text-sm mb-1" dir="rtl">מה המספר החסר?</p>
      <p className="text-3xl font-black text-green-700" dir="ltr">{q.question}</p>
    </div>
  ),
  // "1 + __ = 3" → "1 ועוד כמה שווה 3?"
  speakText: (q) => `${q.question.replace('__', 'כמה').replace('+', 'ועוד').replace('=', 'שווה')}?`,
});

export const mathStoriesConfig = defineConfig({
  gameType: 'math-stories', emoji: '📝', title: 'בעיות מילוליות',
  description: 'פתור בעיות מתמטיות בעברית — מילים למספרים!', theme: 'blue',
  buttonLabel: '📝 בואו נפתור!',
  questions: MATH_STORY_QUESTIONS, questionsPerGame: QUESTIONS_PER_GAME,
  getChoices: (q) => shuffle([q.answer, ...q.wrongOptions]),
  isCorrect: (c, q) => c === q.answer,
  getCorrectLabel: (q) => q.answer,
  renderQuestion: (q) => (
    <div className="w-full flex flex-col items-center gap-2">
      <div className="text-5xl">{q.emoji}</div>
      <p className="text-center text-gray-700 text-base font-semibold leading-relaxed" dir="rtl">
        {q.question}
      </p>
    </div>
  ),
});
