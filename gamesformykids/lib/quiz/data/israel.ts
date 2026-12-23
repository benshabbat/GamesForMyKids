// ידע על ישראל
type IsraelQuestion = {
  id: number;
  question: string;
  answers: [string, string, string, string];
  correctIndex: number;
  emoji: string;
  category: 'גאוגרפיה' | 'היסטוריה' | 'תרבות' | 'טבע' | 'ערים';
  funFact: string;
};

export const ISRAEL_QUESTIONS: IsraelQuestion[] = [
  { id: 1,  category: 'ערים',      emoji: '🏙️', question: 'מהי בירת ישראל?',                                          answers: ['תל אביב', 'ירושלים', 'חיפה', 'באר שבע'],             correctIndex: 1, funFact: 'ירושלים היא עיר הקודש של שלוש דתות!' },
  { id: 2,  category: 'גאוגרפיה', emoji: '🌊', question: 'מהו הים הגדול ביותר שגובל בישראל?',                        answers: ['ים כינרת', 'ים המלח', 'הים התיכון', 'ים סוף'],       correctIndex: 2, funFact: 'הים התיכון מתפרס על פני 2.5 מיליון קמ"ר!' },
  { id: 3,  category: 'טבע',       emoji: '🌺', question: 'מהו פרח הלאום של ישראל?',                                  answers: ['ורד', 'נרקיס', 'כלנית', 'חמצית'],                    correctIndex: 2, funFact: 'הכלנית פורחת בדרך כלל בחודשי ינואר-מרץ' },
  { id: 4,  category: 'גאוגרפיה', emoji: '🏔️', question: 'מהו ההר הגבוה ביותר בגליל?',                              answers: ['הר הכרמל', 'הר מירון', 'הר הנגב', 'הר תבור'],       correctIndex: 1, funFact: 'הר מירון מגיע לגובה 1,208 מטרים!' },
  { id: 5,  category: 'היסטוריה',  emoji: '📅', question: 'באיזו שנה הוכרזה מדינת ישראל?',                            answers: ['1946', '1947', '1948', '1949'],                       correctIndex: 2, funFact: 'ישראל הוכרזה ב-5 באייר תש"ח, 14 במאי 1948' },
  { id: 6,  category: 'תרבות',    emoji: '✡️', question: 'כמה מגני דוד יש על דגל ישראל?',                             answers: ['0', '1', '2', '6'],                                   correctIndex: 1, funFact: 'מגן דוד בנוי משני משולשים שמונחים זה על זה!' },
  { id: 7,  category: 'גאוגרפיה', emoji: '🌊', question: 'מהו הים הנמוך ביותר בעולם?',                               answers: ['ים סוף', 'ים כינרת', 'ים המלח', 'הים התיכון'],       correctIndex: 2, funFact: 'ים המלח נמצא 430 מטר מתחת לפני הים!' },
  { id: 8,  category: 'ערים',      emoji: '🏖️', question: 'איזו עיר נקראת "עיר ללא הפסקה"?',                         answers: ['ירושלים', 'חיפה', 'תל אביב', 'אילת'],                correctIndex: 2, funFact: 'תל אביב-יפו היא מרכז הטכנולוגיה של ישראל' },
  { id: 9,  category: 'טבע',       emoji: '🐦', question: 'מהי ציפור הלאום של ישראל?',                                answers: ['נשר', 'יונה', 'שחף', 'דוכיפת'],                      correctIndex: 3, funFact: 'הדוכיפת נבחרה בשנת 2008 בהצבעה עממית!' },
  { id: 10, category: 'היסטוריה',  emoji: '🏛️', question: 'כמה שנים ישראל קיימת בשנת 2023?',                         answers: ['65', '70', '75', '80'],                               correctIndex: 2, funFact: 'ישראל חגגה 75 שנה לעצמאות ב-2023' },
  { id: 11, category: 'גאוגרפיה', emoji: '🌊', question: 'מהו הנהר הארוך ביותר בישראל?',                             answers: ['ירמוך', 'קישון', 'ירדן', 'זבולון'],                  correctIndex: 2, funFact: 'הירדן זורם אל ים המלח — המקום הנמוך ביותר על פני כדור הארץ!' },
  { id: 12, category: 'תרבות',    emoji: '🎵', question: 'מה שם ההמנון הלאומי של ישראל?',                             answers: ['ארצנו', 'התקווה', 'שיר השירים', 'עם ישראל חי'],    correctIndex: 1, funFact: 'התקווה מבוססת על שיר שנכתב ב-1878' },
  { id: 13, category: 'ערים',      emoji: '🏔️', question: 'איזו עיר ממוקמת על הכרמל?',                               answers: ['תל אביב', 'ירושלים', 'חיפה', 'נצרת'],               correctIndex: 2, funFact: 'חיפה היא עיר הנמל הגדולה בישראל' },
  { id: 14, category: 'טבע',       emoji: '🌊', question: 'כמה קילומטרים חוף ים ים-תיכוני לישראל?',                  answers: ['100', '150', '190', '250'],                           correctIndex: 2, funFact: 'חוף הים התיכון של ישראל הוא כ-190 ק"מ' },
  { id: 15, category: 'היסטוריה',  emoji: '🕍', question: 'מי כתב את "מדינת היהודים"?',                               answers: ['חיים ויצמן', 'דוד בן גוריון', 'תאודור הרצל', 'זאב ז\'בוטינסקי'], correctIndex: 2, funFact: 'הרצל כתב את הספר ב-1896 בוינה' },
  { id: 16, category: 'גאוגרפיה', emoji: '🏜️', question: 'איך נקרא האזור המדברי בדרום ישראל?', answers: ['הגליל', 'הנגב', 'השרון', 'הגולן'], correctIndex: 1, funFact: 'הנגב הוא יותר מחצי משטח המדינה!' },
  { id: 17, category: 'היסטוריה', emoji: '🗳️', question: 'מי היה ראש הממשלה הראשון של ישראל?', answers: ['חיים ויצמן', 'גולדה מאיר', 'דוד בן גוריון', 'מנחם בגין'], correctIndex: 2, funFact: 'בן גוריון הכריז על הקמת המדינה, ואחר כך גר בקיבוץ שדה בוקר בנגב!' },
  { id: 18, category: 'היסטוריה', emoji: '🏰', question: 'איזה מבצר עתיק עומד על הר ליד ים המלח?', answers: ['מצדה', 'עכו', 'קיסריה', 'לטרון'], correctIndex: 0, funFact: 'המלך הורדוס בנה במצדה ארמון לפני יותר מאלפיים שנה!' },
  { id: 19, category: 'תרבות', emoji: '🎨', question: 'באילו צבעים דגל ישראל?', answers: ['אדום ולבן', 'ירוק וצהוב', 'שחור ולבן', 'כחול ולבן'], correctIndex: 3, funFact: 'הפסים הכחולים מזכירים את הפסים של הטלית!' },
  { id: 20, category: 'תרבות', emoji: '🕯️', question: 'איזה כלי עם שבעה קנים מופיע על סמל המדינה?', answers: ['גביע', 'מנורה', 'שופר', 'כתר'], correctIndex: 1, funFact: 'משני צידי המנורה יש ענפי זית — סימן לשלום!' },
  { id: 21, category: 'תרבות', emoji: '📖', question: 'באיזו שפה כתוב רוב התנ״ך?', answers: ['אנגלית', 'יוונית', 'עברית', 'רוסית'], correctIndex: 2, funFact: 'חלק קטן ממנו כתוב בארמית, שפה קרובה לעברית!' },
  { id: 22, category: 'טבע', emoji: '🐐', question: 'איזו חיה עם קרניים גדולות חיה ליד עין גדי?', answers: ['יעל', 'זברה', 'גמל', 'קרנף'], correctIndex: 0, funFact: 'היעלים מטפסים על צוקים תלולים בלי ליפול!' },
  { id: 23, category: 'טבע', emoji: '🦅', question: 'כמה ציפורים נודדות עוברות מעל ישראל בכל שנה, בערך?', answers: ['מאה', 'אלף', 'מיליון', 'חצי מיליארד'], correctIndex: 3, funFact: 'ישראל נמצאת על דרך הנדידה בין אירופה לאפריקה!' },
  { id: 24, category: 'ערים', emoji: '🐠', question: 'מהי העיר הדרומית ביותר בישראל?', answers: ['באר שבע', 'אילת', 'חיפה', 'טבריה'], correctIndex: 1, funFact: 'באילת יש שונית אלמוגים עם דגים צבעוניים!' },
  { id: 25, category: 'ערים', emoji: '⛵', question: 'איזו עיר נמצאת על שפת הכינרת?', answers: ['נתניה', 'אשדוד', 'טבריה', 'ירושלים'], correctIndex: 2, funFact: 'טבריה נבנתה לפני כאלפיים שנה!' },
];

export const ISRAEL_CATEGORIES = ['הכל', 'גאוגרפיה', 'היסטוריה', 'תרבות', 'טבע', 'ערים'] as const;
export type IsraelCategory = typeof ISRAEL_CATEGORIES[number];

export const ISRAEL_CATEGORY_COLORS: Record<IsraelCategory, string> = {
  'הכל':      'bg-blue-600 text-white',
  'גאוגרפיה': 'bg-teal-700 text-white',
  'היסטוריה': 'bg-amber-700 text-white',
  'תרבות':    'bg-purple-600 text-white',
  'טבע':      'bg-green-700 text-white',
  'ערים':     'bg-rose-600 text-white',
};
