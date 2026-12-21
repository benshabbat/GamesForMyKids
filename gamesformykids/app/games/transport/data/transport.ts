// כלי תחבורה
export type TransportQuestion = {
  id: number;
  vehicle: string;
  emoji: string;
  type: 'יבשה' | 'ים' | 'אוויר' | 'מסילה';
  question: string;
  answers: [string, string, string, string];
  correctIndex: number;
  funFact: string;
};

export const TRANSPORT_QUESTIONS: TransportQuestion[] = [
  { id: 1,  vehicle: 'מטוס',        emoji: '☁️', type: 'אוויר',  question: 'מהו כלי תחבורה שעף בשמיים ומוביל נוסעים לארצות שונות?',          answers: ['ספינה', 'רכבת', 'מטוס', 'מסוק'],            correctIndex: 2, funFact: 'מטוס הנוסעים הגדול ביותר הוא ה-Airbus A380!' },
  { id: 2,  vehicle: 'ספינה',       emoji: '🌊', type: 'ים',     question: 'מה כלי התחבורה הגדול ביותר שנוסע על הים?',                         answers: ['סירה', 'ספינה', 'מנוף', 'קיאק'],              correctIndex: 1, funFact: 'ספינת המשא הגדולה בעולם ארוכה כמעט כמו 4 מגרשי כדורגל!' },
  { id: 3,  vehicle: 'רכבת',        emoji: '🛤️', type: 'מסילה', question: 'כלי תחבורה שנוסע על פסי ברזל מעיר לעיר:',                           answers: ['אוטובוס', 'חשמלית', 'רכבת', 'מכונית'],          correctIndex: 2, funFact: 'רכבת מגנטית ביפן הגיעה בניסוי למהירות של 603 קמ"ש!' },
  { id: 4,  vehicle: 'אוטובוס',     emoji: '🛣️', type: 'יבשה',  question: 'כלי תחבורה ציבורי גדול בעיר שמסיע הרבה נוסעים:',                   answers: ['מונית', 'אוטובוס', 'אופנוע', 'קורקינט'],     correctIndex: 1, funFact: 'אוטובוס ממוצע יכול להסיע 50-80 נוסעים!' },
  { id: 5,  vehicle: 'מסוק',        emoji: '☁️', type: 'אוויר',  question: 'כלי טיס שיכול לרחף במקום אחד ולנחות בכל מקום:',                    answers: ['מטוס', 'מסוק', 'בלון', 'מטוס קרב'],           correctIndex: 1, funFact: 'מסוקים משמשים להצלה, לרפואה ולמשטרה!' },
  { id: 6,  vehicle: 'אופניים',     emoji: '🛣️', type: 'יבשה',  question: 'כלי רכב ידידותי לסביבה שמונעים בכוח הרגליים:',                     answers: ['מכונית', 'אופנוע', 'אופניים', 'כיסא גלגלים'], correctIndex: 2, funFact: 'יש יותר אופניים בעולם מכלי רכב ממונעים!' },
  { id: 7,  vehicle: 'סירת משוטים', emoji: '🌊', type: 'ים',     question: 'כלי שיט קטן שמונע בכוח האדם עם משוטים:',                           answers: ['ספינה', 'סירת מנוע', 'סירת משוטים', 'גלשן'],  correctIndex: 2, funFact: 'משוטים שימשו בני אדם לפני אלפי שנים!' },
  { id: 8,  vehicle: 'רכבת תחתית',  emoji: '🛤️', type: 'מסילה', question: 'רכבת שנוסעת מתחת לאדמה בעיר:',                                      answers: ['חשמלית', 'רכבת תחתית', 'רכבל', 'מנהרה'],        correctIndex: 1, funFact: 'לונדון היא בעלת הרכבת התחתית הוותיקה בעולם — משנת 1863!' },
  { id: 9,  vehicle: 'מכונית',      emoji: '🛣️', type: 'יבשה',  question: 'כלי תחבורה פרטי עם 4 גלגלים שרוב המשפחות משתמשות בו:',             answers: ['אופנוע', 'מכונית', 'אוטובוס', 'ג\'יפ'],     correctIndex: 1, funFact: 'הרכב הנפוץ ביותר בישראל הוא טויוטה קורולה!' },
  { id: 10, vehicle: 'חללית',       emoji: '☁️', type: 'אוויר',  question: 'כלי טיס שטס אל החלל:',                                               answers: ['מסוק', 'בלון', 'חללית', 'מטוס'],             correctIndex: 2, funFact: 'חלליות מביאות אסטרונאוטים לתחנת החלל!' },
  { id: 11, vehicle: 'אמבולנס',     emoji: '🛣️', type: 'יבשה',  question: 'מכונית מיוחדת שמסיעה חולים לבית חולים במהירות:',                   answers: ['מכונית משטרה', 'אמבולנס', 'כבאית', 'ג\'יפ'], correctIndex: 1, funFact: 'בישראל האמבולנסים של מגן דוד אדום מסומנים במגן דוד אדום!' },
  { id: 12, vehicle: 'סירת מפרש',   emoji: '🌊', type: 'ים',     question: 'כלי שיט שמונע בעזרת רוח ומפרש:',                                   answers: ['ספינה', 'קיאק', 'סירת מפרש', 'סירת מנוע'],   correctIndex: 2, funFact: 'סירות המפרש המהירות בעולם יכולות לשוט ביותר מ-100 קמ"ש!' },
  { id: 13, vehicle: 'טרקטור',      emoji: '🛣️', type: 'יבשה',  question: 'כלי רכב חזק שמשמש בחקלאות לחרישת שדות:',                           answers: ['עגורן', 'טרקטור', 'מכונת חפירה', 'משאית'],   correctIndex: 1, funFact: 'טרקטור יכול לגרור משא של עשרות טונות!' },
  { id: 14, vehicle: 'מטוס קרב',    emoji: '☁️', type: 'אוויר',  question: 'מטוס מהיר מאוד של חיל האוויר, שטס מהר יותר מהקול:',                    answers: ['מסוק', 'מטוס נוסעים', 'מטוס קרב', 'רחפן'],  correctIndex: 2, funFact: 'מטוסי קרב יכולים לתמרן ב-G שבני אדם רגילים לא יכולים לעמוד בהם!' },
  { id: 15, vehicle: 'קיאק',        emoji: '🌊', type: 'ים',     question: 'סירה קטנה וצרה ששטה בנהרות ובים בעזרת משוטים:',                  answers: ['גלשן', 'קיאק', 'ספינה', 'סירת מנוע'],        correctIndex: 1, funFact: 'קיאק מגיע ממסורת הציד של האינואיטים!' },
];

export const TRANSPORT_TYPES = ['הכל', 'יבשה', 'ים', 'אוויר', 'מסילה'] as const;
export type TransportType = typeof TRANSPORT_TYPES[number];

export const TYPE_STYLES: Record<TransportType, { icon: string; color: string }> = {
  'הכל':   { icon: '🌐', color: 'from-slate-500 to-slate-600' },
  'יבשה':  { icon: '🚗', color: 'from-green-700 to-green-800' },
  'ים':    { icon: '🚢', color: 'from-blue-600 to-blue-700' },
  'אוויר': { icon: '✈️', color: 'from-sky-700 to-sky-800' },
  'מסילה': { icon: '🚂', color: 'from-amber-700 to-amber-800' },
};
