// עולם הטבע - שאלות מדעי הטבע לילדים
import type { QuizQuestion } from '@/lib/types';

type NatureQuestion = QuizQuestion & {
  id: number;
  answers: [string, string, string, string];
  emoji: string;
  category: 'בעלי חיים' | 'צמחים' | 'מזג אוויר' | 'חלל' | 'מים';
  funFact: string;
};

export const NATURE_QUESTIONS: NatureQuestion[] = [
  { id: 1,  category: 'בעלי חיים', emoji: '🦋', question: 'איך קוראים לתהליך שבו זחל הופך לפרפר?',           answers: ['שינה', 'גדילה', 'נדידה', 'מטמורפוזה'],       correctIndex: 3, funFact: 'המטמורפוזה לוקחת בין שבועיים לחודשיים!' },
  { id: 2,  category: 'בעלי חיים', emoji: '🐬', question: 'מה בעל החיים החכם ביותר בים?',                    answers: ['כריש', 'דולפין', 'לוויתן', 'תמנון'],          correctIndex: 1, funFact: 'דולפינים יכולים לזהות את עצמם במראה!' },
  { id: 3,  category: 'צמחים',    emoji: '🌵', question: 'באיזה אזור גדל הקקטוס?',                           answers: ['יער גשם', 'מדבר', 'ים', 'הרים'],              correctIndex: 1, funFact: 'הקקטוס יכול לאחסן מאות ליטרים של מים!' },
  { id: 4,  category: 'חלל',      emoji: '🌙', question: 'כמה זמן לוקח לירח להקיף את כדור הארץ?',           answers: ['שבוע', 'חודש', 'שנה', 'יום'],                  correctIndex: 1, funFact: 'הירח מתרחק מכדור הארץ ב-3.8 ס"מ בשנה!' },
  { id: 5,  category: 'מזג אוויר', emoji: '⚡', question: 'מה קודם — ברק או רעם?',                           answers: ['רעם', 'ברק', 'שניהם יחד', 'תלוי במזג האוויר'], correctIndex: 1, funFact: 'הברק מהיר אור, הרעם מהיר קול — ולכן הברק מגיע ראשון!' },
  { id: 6,  category: 'מים',      emoji: '🌊', question: 'כמה אחוזים משטח כדור הארץ מכוסים במים?',            answers: ['50%', '60%', '71%', '80%'],                    correctIndex: 2, funFact: 'רק 3% ממי כדור הארץ הם מים מתוקים!' },
  { id: 7,  category: 'בעלי חיים', emoji: '🐙', question: 'כמה ידיים יש לתמנון?',                            answers: ['6', '7', '8', '10'],                            correctIndex: 2, funFact: 'לתמנון יש 3 לבבות ו-9 מוחות!' },
  { id: 8,  category: 'צמחים',    emoji: '🌳', question: 'מה הדבר שעצים קולטים ומשחררים לסביבה?',           answers: ['חמצן בלבד', 'פחמן דו-חמצני בלבד', 'בולעים CO₂ ופולטים O₂', 'מים'],  correctIndex: 2, funFact: 'עץ אחד יכול לספוג כ-22 ק"ג CO₂ בשנה!' },
  { id: 9,  category: 'חלל',      emoji: '☀️', question: 'תוך כמה דקות אור השמש מגיע לכדור הארץ?',              answers: ['5 דקות', '8 דקות', '15 דקות', '1 שעה'],         correctIndex: 1, funFact: 'אם השמש תכבה, נדע על כך רק לאחר 8 דקות!' },
  { id: 10, category: 'בעלי חיים', emoji: '🦜', question: 'איזו ציפור יכולה לדבר?',                          answers: ['נשר', 'פינגווין', 'תוכי', 'יונה'],             correctIndex: 2, funFact: 'תוכים יכולים לחיות עד 80 שנה!' },
  { id: 11, category: 'מזג אוויר', emoji: '🌈', question: 'מתי נוצרת קשת בענן?',                             answers: ['לפני גשם', 'בזמן גשם', 'אחרי גשם ובשמש', 'בלילה'],          correctIndex: 2, funFact: 'קשת בענן היא למעשה עיגול שלם — אנחנו רואים חצי!' },
  { id: 12, category: 'מים',      emoji: '❄️', question: 'בכמה מעלות קופאים מים?',                           answers: ['\u200e-10°C', '0°C', '10°C', '100°C'],               correctIndex: 1, funFact: 'מי ים קופאים בערך במינוס 2 מעלות, כי הם מלוחים!' },
  { id: 13, category: 'חלל',      emoji: '🔭', question: 'מה הכוכב הלכת הגדול ביותר במערכת השמש?',          answers: ['שבתאי', 'נפטון', 'צדק', 'אורנוס'],             correctIndex: 2, funFact: 'צדק כל כך גדול — 1,300 כדורי ארץ נכנסים בתוכו!' },
  { id: 14, category: 'בעלי חיים', emoji: '🦎', question: 'איזה זוחל יכול לשנות צבע?',                       answers: ['נחש', 'תנין', 'כמאליאון', 'צב']  ,             correctIndex: 2, funFact: 'הכמאליאון משנה צבע בעיקר בגלל רגשות ולא הסוואה!' },
  { id: 15, category: 'צמחים',    emoji: '🍃', question: 'מה פונקציית העלים של הצמח?',                       answers: ['הגנה', 'פוטוסינתזה', 'נשיאת מזון', 'רבייה'],  correctIndex: 1, funFact: 'פוטוסינתזה היא התהליך שבו צמחים מייצרים אוכל מאור שמש!' },
  { id: 16, category: 'מזג אוויר', emoji: '🌞', question: 'באיזו עונה הכי חם בישראל?', answers: ['חורף', 'סתיו', 'קיץ', 'אביב'], correctIndex: 2, funFact: 'בקיץ גם הימים ארוכים יותר מהלילות!' },
  { id: 17, category: 'מזג אוויר', emoji: '☁️', question: 'ממה עשויים העננים?', answers: ['צמר גפן', 'טיפות מים קטנטנות', 'עשן', 'סוכר'], correctIndex: 1, funFact: 'בעננים גבוהים וקרים יש גם גבישי קרח!' },
  { id: 18, category: 'מזג אוויר', emoji: '🌪️', question: 'איך קוראים לרוח חזקה מאוד שמסתובבת כמו משפך?', answers: ['בריזה', 'ערפל', 'טל', 'טורנדו'], correctIndex: 3, funFact: 'המשפך של הטורנדו יורד מענן סערה ומגיע עד הקרקע!' },
  { id: 19, category: 'מים', emoji: '💨', question: 'לאן הולכים המים כשהשמש מייבשת שלולית?', answers: ['הם נעלמים לתמיד', 'הם עולים לאוויר', 'הם נהיים חול', 'הם נהיים אבן'], correctIndex: 1, funFact: 'זה נקרא התאדות: אדי המים עולים לאוויר, ושם נוצרים מהם עננים!' },
  { id: 20, category: 'מים', emoji: '🏖️', question: 'איזה טעם יש למי הים?', answers: ['מתוק', 'חמוץ', 'מלוח', 'אין להם טעם'], correctIndex: 2, funFact: 'המלח מגיע לים מהסלעים שהגשם והנהרות שוטפים!' },
  { id: 21, category: 'מים', emoji: '🏞️', question: 'לאן זורמים רוב הנהרות?', answers: ['אל הים', 'אל השמיים', 'אל ראש ההר', 'אל המדבר'], correctIndex: 0, funFact: 'הנהרות מתחילים במקום גבוה וזורמים למטה, עד לים או לאגם!' },
  { id: 22, category: 'צמחים', emoji: '🌻', question: 'ממה צומח צמח חדש?', answers: ['מאבן', 'מזרע', 'מנוצה', 'מצדף'], correctIndex: 1, funFact: 'בתוך הזרע מחכה צמח קטנטן, ועם מים הוא מתחיל לנבוט!' },
  { id: 23, category: 'צמחים', emoji: '🥕', question: 'איזה חלק של צמח הגזר אנחנו אוכלים?', answers: ['את הפרח', 'את הזרע', 'את העלה', 'את השורש'], correctIndex: 3, funFact: 'הגזר הוא שורש שגדל מתחת לאדמה!' },
  { id: 24, category: 'חלל', emoji: '⭐', question: 'איפה הכי קל לראות כוכבים?', answers: ['בעיר מוארת', 'במקום חשוך', 'ליד פנס רחוב', 'בתוך הבית'], correctIndex: 1, funFact: 'אורות העיר מסתירים את הכוכבים החלשים!' },
  { id: 25, category: 'חלל', emoji: '🌍', question: 'כמה זמן לוקח לכדור הארץ להסתובב סביב עצמו?', answers: ['שעה', 'חודש', 'יממה', 'שנה'], correctIndex: 2, funFact: 'בגלל הסיבוב הזה יש לנו יום ולילה!' },
];

export const NATURE_CATEGORIES = ['הכל', 'בעלי חיים', 'צמחים', 'מזג אוויר', 'חלל', 'מים'] as const;
export type NatureCategory = (typeof NATURE_CATEGORIES)[number];

export const NATURE_CATEGORY_COLORS: Record<NatureCategory, string> = {
  'הכל':       'bg-green-700 text-white',
  'בעלי חיים': 'bg-amber-700 text-white',
  'צמחים':     'bg-emerald-700 text-white',
  'מזג אוויר': 'bg-blue-600 text-white',
  'חלל':       'bg-indigo-600 text-white',
  'מים':       'bg-cyan-700 text-white',
};
