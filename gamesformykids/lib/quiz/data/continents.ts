// יבשות העולם
type ContinentQuestion = {
  id: number;
  question: string;
  answers: [string, string, string, string];
  correctIndex: number;
  emoji: string;
  continent?: string;
  funFact: string;
};

export const CONTINENT_QUESTIONS: ContinentQuestion[] = [
  { id: 1,  emoji: '🌐', continent: 'אסיה', question: 'מה היבשת הגדולה ביותר בעולם?',                              answers: ['אפריקה', 'אסיה', 'אמריקה הצפונית', 'אירופה'],           correctIndex: 1, funFact: 'אסיה מהווה כ-30% משטח היבשה של כדור הארץ!' },
  { id: 2,  emoji: '🧊', continent: 'אנטרקטיקה', question: 'מה היבשת הקרה ביותר בעולם?',                           answers: ['ארקטיקה', 'אנטרקטיקה', 'קנדה', 'רוסיה'],        correctIndex: 1, funFact: 'אנטרקטיקה מכילה כ-70% מהמים המתוקים של כדור הארץ!' },
  { id: 3,  emoji: '🦘', continent: 'אוסטרליה', question: 'באיזו יבשת חי הקנגורו?',                                 answers: ['אסיה', 'אפריקה', 'אמריקה הצפונית', 'אוסטרליה'],         correctIndex: 3, funFact: 'אוסטרליה היא המדינה היחידה שתופסת יבשת שלמה!' },
  { id: 4,  emoji: '🗺️', continent: 'אסיה', question: 'באיזו יבשת נמצאת ישראל?',                                    answers: ['אפריקה', 'אירופה', 'אסיה', 'אמריקה הצפונית'],            correctIndex: 2, funFact: 'אסיה היא היבשת המאוכלסת ביותר בעולם!' },
  { id: 5,  emoji: '🗺️', continent: 'אירופה', question: 'באיזו יבשת נמצאת צרפת?',                                  answers: ['אסיה', 'אמריקה הצפונית', 'אפריקה', 'אירופה'],            correctIndex: 3, funFact: 'אירופה היא היבשת השנייה הקטנה בשטח!' },
  { id: 6,  emoji: '🗺️', continent: 'אמריקה', question: 'באיזו יבשת נמצאת ברזיל?',                                  answers: ['אפריקה', 'אסיה', 'אמריקה הדרומית', 'אירופה'],   correctIndex: 2, funFact: 'ברזיל היא המדינה הגדולה ביותר באמריקה הדרומית!' },
  { id: 7,  emoji: '🏔️', continent: 'אסיה', question: 'באיזו יבשת נמצא הר האוורסט הגבוה בעולם?',                    answers: ['אפריקה', 'אסיה', 'אמריקה הצפונית', 'אירופה'],            correctIndex: 1, funFact: 'אוורסט גבוה 8,849 מטרים — הגבוה בעולם!' },
  { id: 8,  emoji: '🦁', continent: 'אפריקה', question: 'באיזו יבשת חי האריה בטבע?',                                answers: ['אסיה', 'אמריקה הצפונית', 'אפריקה', 'אוסטרליה'],         correctIndex: 2, funFact: 'אפריקה היא היבשת עם המגוון הביולוגי הגדול ביותר!' },
  { id: 9,  emoji: '🌊', continent: 'אוסטרליה', question: 'מה המחסום הגדול ביותר בעולם הנמצא ליד אוסטרליה?',       answers: ['מחסום האלמוגים', 'מחסום הקרח', 'מחסום הצוקים', 'מחסום הנהרות'], correctIndex: 0, funFact: 'שונית האלמוגים הגדולה (GBR) היא המבנה הביולוגי הגדול בעולם!' },
  { id: 10, emoji: '🗼', continent: 'אירופה', question: 'באיזו יבשת נמצא מגדל אייפל?',                               answers: ['אסיה', 'אפריקה', 'אירופה', 'אמריקה הצפונית'],            correctIndex: 2, funFact: 'מגדל אייפל נבנה ב-1889 ותוכנן לעמוד רק 20 שנה!' },
  { id: 11, emoji: '🐊', continent: 'אמריקה', question: 'באיזו יבשת נמצא יער הגשם האמזוני?',                        answers: ['אפריקה', 'אסיה', 'אמריקה הדרומית', 'אמריקה הצפונית'], correctIndex: 2, funFact: 'יער הגשם האמזוני הוא יער הגשם הגדול ביותר בעולם!' },
  { id: 12, emoji: '🌐', continent: 'הכל', question: 'כמה יבשות יש בכדור הארץ, אם סופרים את אמריקה הצפונית ואמריקה הדרומית בנפרד?',                                    answers: ['5', '6', '7', '8'],                               correctIndex: 2, funFact: '7 יבשות: אסיה, אפריקה, אמריקה צפונית ודרומית, אנטרקטיקה, אירופה, אוסטרליה!' },
];

