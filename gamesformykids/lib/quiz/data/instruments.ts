// כלי נגינה
type InstrumentQuestion = {
  id: number;
  instrument: string;
  emoji: string;
  family: 'מיתרים' | 'נשיפה' | 'הקשה' | 'מקלדת';
  description: string;
  wrongFamilies: string[];
  wrongInstruments: [string, string, string];
};

export const INSTRUMENTS: InstrumentQuestion[] = [
  { id: 1,  instrument: 'גיטרה',     emoji: '🎶', family: 'מיתרים',  description: 'כלי מיתרים נפוץ, מנגנים עליו בצביטה',     wrongFamilies: ['נשיפה','הקשה'],      wrongInstruments: ['כינור', 'צ\'לו', 'כינור בס'] },
  { id: 2,  instrument: 'כינור',     emoji: '🎶', family: 'מיתרים',  description: 'כלי מיתרים, מנגנים עליו בקשת',            wrongFamilies: ['נשיפה','מקלדת'],     wrongInstruments: ['גיטרה', 'נבל', 'בנג\'ו'] },
  { id: 3,  instrument: 'פסנתר',     emoji: '🎶', family: 'מקלדת',   description: 'כלי מקלדת גדול עם 88 קלידים',             wrongFamilies: ['מיתרים','הקשה'],     wrongInstruments: ['אקורדיון', 'מלודיקה', 'סינתיסייזר'] },
  { id: 4,  instrument: 'תוף',       emoji: '🎶', family: 'הקשה',    description: 'מנגנים עליו עם מקלות, שומרים על קצב',     wrongFamilies: ['מיתרים','נשיפה'],    wrongInstruments: ['משולש', 'מצילתיים', 'טמבורין'] },
  { id: 5,  instrument: 'חצוצרה',   emoji: '🎶', family: 'נשיפה',   description: 'כלי נחושת, נושפים לתוכו',                 wrongFamilies: ['מיתרים','הקשה'],     wrongInstruments: ['חליל', 'קלרינט', 'חלילית'] },
  { id: 6,  instrument: 'בנג\'ו',     emoji: '🎶', family: 'מיתרים',  description: 'כלי מיתרים עגול, פורטים עליו באצבעות',   wrongFamilies: ['נשיפה','מקלדת'],     wrongInstruments: ['כינור', 'צ\'לו', 'גיטרה'] },
  { id: 7,  instrument: 'סקסופון',   emoji: '🎶', family: 'נשיפה',   description: 'כלי מתכת עם קנה, נפוץ בג\'אז',           wrongFamilies: ['מיתרים','הקשה'],     wrongInstruments: ['חצוצרה', 'חליל', 'חלילית'] },
  { id: 8,  instrument: 'דרבוקה',    emoji: '🎶', family: 'הקשה',    description: 'תוף בצורת גביע, מתופפים עליו בכפות הידיים',         wrongFamilies: ['נשיפה','מיתרים'],    wrongInstruments: ['טמבורין', 'משולש', 'מצילתיים'] },
  { id: 9,  instrument: 'הרמוניקה',  emoji: '🎶', family: 'נשיפה',   description: 'כלי קטן שנושפים בו ושואפים',             wrongFamilies: ['מיתרים','הקשה'],     wrongInstruments: ['חליל', 'חלילית', 'חצוצרה'] },
  { id: 10, instrument: 'בס',        emoji: '🎶', family: 'מיתרים',  description: 'גיטרה עם צלילים עמוקים, 4 מיתרים',        wrongFamilies: ['הקשה','נשיפה'],      wrongInstruments: ['כינור', 'נבל', 'צ\'לו'] },
  { id: 11, instrument: 'אורגן',     emoji: '🎶', family: 'מקלדת',   description: 'כלי מקלדת גדול עם צינורות, נמצא בכנסיות ובאולמות קונצרטים',     wrongFamilies: ['מיתרים','נשיפה'],    wrongInstruments: ['פסנתר', 'אקורדיון', 'מלודיקה'] },
  { id: 12, instrument: 'כינור בס',  emoji: '🎶', family: 'מיתרים',  description: 'הכלי הגדול ביותר במשפחת הכינורות',        wrongFamilies: ['הקשה','מקלדת'],      wrongInstruments: ['כינור', 'צ\'לו', 'נבל'] },
];

