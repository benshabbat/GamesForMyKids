import type { QuizQuestion } from '@/lib/types';

export type TriviaCategory = 'טבע' | 'מדע' | 'היסטוריה' | 'חלל' | 'בעלי חיים' | 'גוף האדם';

export interface TriviaQuestion extends QuizQuestion {
  id: string;
  category: TriviaCategory;
  funFact: string;
}

export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  // טבע
  { id: 't1', category: 'טבע', question: 'איזה חלק בצמח סופג מים מהאדמה?', answers: ['העלים', 'השורשים', 'הפרחים', 'הפירות'], correctIndex: 1, funFact: 'השורשים גם מחזיקים את הצמח חזק באדמה!' },
  { id: 't2', category: 'טבע', question: 'מהו המקום הנמוך ביותר בעולם?', answers: ['הים התיכון', 'ים כינרת', 'ים המלח', 'אילת'], correctIndex: 2, funFact: 'ים המלח הוא הנקודה הנמוכה ביותר בעולם!' },
  { id: 't3', category: 'טבע', question: 'מאיזה צמח מכינים שוקולד?', answers: ['וניל', 'קקאו', 'קינמון', 'קפה'], correctIndex: 1, funFact: 'עץ הקאקאו גדל רק באזורים טרופיים חמים!' },
  { id: 't4', category: 'טבע', question: 'כמה עצמות יש לנחש?', answers: ['אפס', 'כמה עשרות', 'מאות', 'בדיוק 100'], correctIndex: 2, funFact: 'לנחש יש בין 200 ל-400 חוליות שדרה!' },
  // מדע
  { id: 'm1', category: 'מדע', question: 'איזה כלי מודד כמה חם או קר?', answers: ['סרגל', 'מאזניים', 'מד חום', 'שעון'], correctIndex: 2, funFact: 'מד חום נקרא גם טרמומטר!' },
  { id: 'm2', category: 'מדע', question: 'מה צמחים צריכים כדי להכין לעצמם אוכל?', answers: ['אור שמש', 'חושך', 'קרח', 'מלח'], correctIndex: 0, funFact: 'הצמחים מכינים אוכל מאור השמש, ומשחררים חמצן שאנחנו נושמים!' },
  { id: 'm3', category: 'מדע', question: 'איזה כוח מושך אותנו אל האדמה?', answers: ['רוח', 'כוח המשיכה', 'מגנט', 'חשמל'], correctIndex: 1, funFact: 'בגלל כוח המשיכה, כשאנחנו קופצים אנחנו חוזרים לקרקע!' },
  { id: 'm4', category: 'מדע', question: 'מה הוא המגנט?', answers: ['אבן חמה', 'חומר שמושך ברזל', 'חומר שמריח', 'חומר צהוב'], correctIndex: 1, funFact: 'כדור הארץ עצמו הוא מגנט ענקי!' },
  // היסטוריה
  { id: 'h1', category: 'היסטוריה', question: 'מי בנה את הפירמידות?', answers: ['הרומאים', 'המצרים העתיקים', 'היוונים', 'הישראלים'], correctIndex: 1, funFact: 'הפירמידה הגדולה של גיזה נבנתה לפני כ-4,500 שנה!' },
  { id: 'h2', category: 'היסטוריה', question: 'מי היה גיבור ישראל הראשון שניצח ענק?', answers: ['שאול', 'יהושע', 'דוד', 'שמשון'], correctIndex: 2, funFact: 'דוד ניצח את גוליית עם אבן וקלע!' },
  { id: 'h3', category: 'היסטוריה', question: 'איפה התרחשו משחקי האולימפיאדה הראשונים?', answers: ['רומא', 'לונדון', 'אולימפיה, יוון', 'פריז'], correctIndex: 2, funFact: 'האולימפיאדה העתיקה החלה ביוון לפני כ-2,800 שנה!' },
  // חלל
  { id: 'c1', category: 'חלל', question: 'מה הכוכב הלכת הקרוב ביותר לשמש?', answers: ['ונוס', 'כדור הארץ', 'מאדים', 'כוכב חמה'], correctIndex: 3, funFact: 'כוכב חמה (מרקורי) סובב את השמש תוך 88 יום בלבד!' },
  { id: 'c2', category: 'חלל', question: 'מה צבע כוכב הלכת מאדים?', answers: ['כחול', 'ירוק', 'אדום', 'לבן'], correctIndex: 2, funFact: 'מאדים אדום בגלל חלודת ברזל על פניו!' },
  { id: 'c3', category: 'חלל', question: 'כמה זמן לוקח לאור מהשמש להגיע לכדור הארץ?', answers: ['1 שנייה', '8 דקות', '1 שעה', '1 יום'], correctIndex: 1, funFact: 'אור נוסע במהירות 300,000 ק"מ לשנייה!' },
  { id: 'c4', category: 'חלל', question: 'מהו כוכב הלכת הגדול ביותר במערכת השמש?', answers: ['שבתאי', 'מאדים', 'נוגה', 'צדק'], correctIndex: 3, funFact: 'צדק (יופיטר) גדול פי 1,300 מכדור הארץ!' },
  // בעלי חיים
  { id: 'a1', category: 'בעלי חיים', question: 'לאיזה בעל חיים יש הצוואר הארוך ביותר?', answers: ['ג\'ירפה', 'פיל', 'פינגווין', 'נחש'], correctIndex: 0, funFact: 'הצוואר של הג\'ירפה יכול להיות באורך 2 מטר!' },
  { id: 'a2', category: 'בעלי חיים', question: 'איזה בעל חיים מטיל ביצים?', answers: ['פרה', 'תרנגולת', 'כלב', 'חתול'], correctIndex: 1, funFact: 'התרנגולת מטילה ביצה כמעט בכל יום!' },
  { id: 'a3', category: 'בעלי חיים', question: 'איזו חיה היא הגדולה ביותר בעולם?', answers: ['פיל', 'ג\'ירפה', 'כריש', 'לוויתן כחול'], correctIndex: 3, funFact: 'הלוויתן הכחול יכול להגיע לאורך של כ-30 מטר!' },
  { id: 'a4', category: 'בעלי חיים', question: 'כמה רגליים יש לחרק?', answers: ['4', '6', '8', '10'], correctIndex: 1, funFact: 'לעכביש יש 8 רגליים, ולכן הוא אינו חרק!' },
  // גוף האדם
  { id: 'g1', category: 'גוף האדם', question: 'מה תפקיד הלב?', answers: ['לעכל אוכל', 'לשאוב דם', 'לנשום', 'לחשוב'], correctIndex: 1, funFact: 'הלב פועם בערך 100,000 פעם בכל יום!' },
  { id: 'g2', category: 'גוף האדם', question: 'מה האיבר הגדול ביותר בגוף?', answers: ['הלב', 'המוח', 'העור', 'הכבד'], correctIndex: 2, funFact: 'העור של מבוגר שוקל כ-4 ק"ג!' },
  { id: 'g3', category: 'גוף האדם', question: 'ממה בנוי הגוף שלנו?', answers: ['אבנים', 'תאים', 'פלסטיק', 'חוטים'], correctIndex: 1, funFact: 'גוף האדם מכיל כ-37 טריליון תאים!' },
  { id: 'g4', category: 'גוף האדם', question: 'כמה שיניים יש לאדם בוגר?', answers: ['20', '28-32', '40', '16'], correctIndex: 1, funFact: 'שיני חלב הן 20, ושיניים קבועות הן 32 (כולל שיני בינה)!' },
];

export const TRIVIA_CATEGORIES: TriviaCategory[] = ['טבע', 'מדע', 'היסטוריה', 'חלל', 'בעלי חיים', 'גוף האדם'];
export const TRIVIA_CATEGORY_EMOJIS: Record<TriviaCategory, string> = {
  'טבע': '🌿', 'מדע': '🔬', 'היסטוריה': '📜', 'חלל': '🚀', 'בעלי חיים': '🐘', 'גוף האדם': '🫀'
};
