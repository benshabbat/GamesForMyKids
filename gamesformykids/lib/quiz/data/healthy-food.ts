type NutritionQuestion = {
  id: number;
  question: string;
  answers: [string, string, string, string];
  correctIndex: number;
  emoji: string;
  funFact: string;
};

export const NUTRITION_QUESTIONS: NutritionQuestion[] = [
  { id: 1,  emoji: '🥗', question: 'כמה ספלים של ירקות ופירות מומלץ לאכול כל יום?', answers: ['1', '2-3', '5 ומעלה', '10'],     correctIndex: 2, funFact: 'WHO ממליצה על 5 מנות פירות וירקות ביום!' },
  { id: 2,  emoji: '💧', question: 'כמה כוסות מים מומלץ לשתות ביום?',               answers: ['2', '4', '8', '15'],              correctIndex: 2, funFact: 'גוף האדם מורכב מ-60% מים!' },
  { id: 3,  emoji: '🍊', question: 'איזה ויטמין יש בתפוז שמחזק את מערכת החיסון?',  answers: ['ויטמין A', 'ויטמין B', 'ויטמין C', 'ויטמין D'], correctIndex: 2, funFact: 'ויטמין C עוזר לגוף להילחם בהצטננות!' },
  { id: 4,  emoji: '🥩', question: 'איזה מינרל חשוב בבשר אדום לבנייה הגוף?',        answers: ['ברזל', 'סידן', 'אשלגן', 'מגנזיום'], correctIndex: 0, funFact: 'ברזל חיוני לייצור כדוריות דם אדומות!' },
  { id: 5,  emoji: '☀️', question: 'איזה ויטמין מייצר הגוף מאור שמש?',               answers: ['ויטמין A', 'ויטמין B12', 'ויטמין C', 'ויטמין D'], correctIndex: 3, funFact: 'ויטמין D חיוני לספיגת סידן ובריאות העצמות!' },
  { id: 6,  emoji: '🥛', question: 'מה המינרל החשוב ביותר בחלב לעצמות?',            answers: ['ברזל', 'סידן', 'אשלגן', 'זרחן'], correctIndex: 1, funFact: 'סידן הוא המינרל הנפוץ ביותר בגוף האדם!' },
  { id: 7,  emoji: '🌾', question: 'מה הפחמימה הבריאה יותר — לחם לבן או חיטה מלאה?', answers: ['לבן', 'חיטה מלאה', 'שניהם שווים', 'תלוי בכמות'], correctIndex: 1, funFact: 'לחם חיטה מלאה מכיל פי 3 יותר סיבים מלחם לבן!' },
  { id: 8,  emoji: '🐟', question: 'איזה חומר חשוב יש בדגים שמועיל למוח?',          answers: ['ויטמין C', 'אומגה 3', 'סידן', 'ברזל'], correctIndex: 1, funFact: 'אומגה 3 מסייע לפעילות תקינה של המוח!' },
  { id: 9,  emoji: '🥦', question: 'איזה ירק נחשב ל"מלך הירקות" מבחינה תזונתית?',   answers: ['גזר', 'מלפפון', 'ברוקולי', 'פלפל'], correctIndex: 2, funFact: 'ברוקולי מכיל יותר ויטמין C מפרי תפוז!' },
  { id: 10, emoji: '🍫', question: 'אוכל מה נחשב ל"לא בריא" ואסור לאכול הרבה ממנו?', answers: ['גזר', 'תפוח', 'שוקולד לבן', 'בננה'], correctIndex: 2, funFact: 'שוקולד לבן מכיל הרבה סוכר ושומן - עדיף לאכול מעט!' },
];

