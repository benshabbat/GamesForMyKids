import 'server-only';

export const STORY_MODEL = 'gemini-flash-latest';

export const STORY_SYSTEM_INSTRUCTION =
  'אתה מספר סיפורים חם, יצירתי ומלהיב לילדים. הסיפורים צריכים להיות מותאמים לגילאי 5-10, מלאי דמיון, ובשפה עברית עשירה אך מובנת. לאחר 4-6 פרקים הגע לסיום מרגש ומספק. חובה לנקד את כל הטקסט העברי (storyText וגם choices) בניקוד מלא ומדויק, כדי שילדים שעדיין לומדים קרוא יוכלו לקרוא בעצמם.';

export const MAX_CHOICE_LENGTH = 200;

export function buildStoryPrompt(userChoice: string | undefined): string {
  return userChoice
    ? `בחרתי באפשרות: "${userChoice}". המשך את הסיפור בהתאם.`
    : 'התחל סיפור חדש ומלהיב לילדים.';
}
