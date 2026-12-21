export interface Character {
  id: string;
  name: string;
  /** The name with niqqud, for TTS only. */
  nameNikud?: string;
  emoji: string;
  /** Feminine characters get the feminine verb and adjective forms in the story. */
  female?: boolean;
}

export interface Setting {
  id: string;
  name: string;
  /** The name with niqqud, for TTS only. */
  nameNikud?: string;
  emoji: string;
}

export interface StoryQuestion {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
}

export interface StoryTemplate {
  id: string;
  theme: string;
  themeEmoji: string;
  panels: string[];
  panelEmojis: string[];
  questions: StoryQuestion[];
}

export const CHARACTERS: Character[] = [
  { id: 'rabbit',   name: 'ארנב',   nameNikud: 'אַרְנָב',   emoji: '🐰' },
  { id: 'fox',      name: 'שועל',   nameNikud: 'שׁוּעָל',   emoji: '🦊' },
  { id: 'bear',     name: 'דוב',    nameNikud: 'דֹּב',    emoji: '🐻' },
  { id: 'lion',     name: 'אריה',   nameNikud: 'אַרְיֵה',   emoji: '🦁' },
  { id: 'prince',   name: 'נסיך',   nameNikud: 'נָסִיךְ',   emoji: '🤴' },
  { id: 'princess', name: 'נסיכה',  nameNikud: 'נְסִיכָה',  emoji: '👸', female: true },
  { id: 'fairy',    name: 'פיה',    nameNikud: 'פֵּיָה',    emoji: '🧚', female: true },
  { id: 'turtle',   name: 'צב',     nameNikud: 'צָב',     emoji: '🐢' },
];

export const SETTINGS: Setting[] = [
  { id: 'forest',  name: 'ביער הקסום',       nameNikud: 'בַּיַּעַר הַקָּסוּם',       emoji: '🌲' },
  { id: 'castle',  name: 'בממלכה קסומה',     nameNikud: 'בְּמַמְלָכָה קְסוּמָה',     emoji: '🏰' },
  { id: 'sea',     name: 'ליד הים',           nameNikud: 'לְיַד הַיָּם',           emoji: '🌊' },
];

// {c1} = char1.name, {c2} = char2.name, {e1} = char1.emoji, {e2} = char2.emoji, {st} = setting.name, {se} = setting.emoji
// {1:masc|fem} / {2:masc|fem} = the form that agrees with char1 / char2;
// {pl:masc|fem} = plural "they" — feminine only when both characters are.
export const STORY_TEMPLATES: StoryTemplate[] = [
  {
    id: 'friendship',
    theme: 'ידידות',
    themeEmoji: '🤝',
    panels: [
      'פעם {1:היה|הייתה} {c1} {e1} {1:שגר|שגרה} {st} {se}.',
      'יום אחד {1:פגש|פגשה} {c1} את {c2} {e2} {2:שנראה עצוב|שנראתה עצובה} מאוד.',
      '"מה קרה?" {1:שאל|שאלה} {c1} בדאגה.',
      '{c2} {2:השיב|השיבה}: "איבדתי את הדרך הביתה..."',
      '{c1} {1:אמר|אמרה}: "{2:אל תדאג|אל תדאגי}! אני אעזור לך!"',
      'יחד הלכו {st} {se} וחיפשו את הבית של {c2}.',
      'סוף סוף מצאו אותו! {c2} {2:אמר|אמרה} תודה גדולה.',
      'מאז {pl:הם נשארו ידידים טובים|הן נשארו ידידות טובות} לכל החיים! 🌟',
    ],
    panelEmojis: ['🌳', '😢', '❓', '🏠', '🤝', '🔍', '🏡', '🌟'],
    questions: [
      {
        question: 'למי הייתה בעיה בהתחלה?',
        options: ['{c2}', '{c1}', 'שניהם', 'אף אחד'],
        correctIndex: 0,
      },
      {
        question: 'מה {c1} {1:הציע|הציעה} לעשות?',
        options: ['לעזור למצוא את הדרך', 'לאכול יחד', 'לשחק משחק', 'ללכת לישון'],
        correctIndex: 0,
      },
      {
        question: 'מה קרה בסוף הסיפור?',
        options: ['{pl:הם נעשו ידידים|הן נעשו ידידות}', '{pl:הם|הן} נפרדו', '{c1} {1:הלך|הלכה} הביתה', '{pl:הם|הן} רבו'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'courage',
    theme: 'אומץ',
    themeEmoji: '💪',
    panels: [
      '{c1} {e1} {1:גר|גרה} {st} {se} {1:ופחד|ופחדה} מכל דבר חדש.',
      'יום אחד {2:הגיע|הגיעה} {c2} {e2} {2:ואמר|ואמרה}: "יש אוצר נסתר {st}!"',
      '{c1} {1:רצה|רצתה} ללכת, אבל {1:פחד|פחדה} מאוד...',
      'אבל {c1} {1:לקח|לקחה} נשימה עמוקה {1:ואמר|ואמרה}: "אני אנסה!"',
      'בדרך {1:נתקל|נתקלה} {c1} במכשולים, אבל {c2} {2:עזר|עזרה}.',
      '{c2} {2:אמר|אמרה}: "אומץ לא אומר שאין פחד — אלא שהולכים בכל זאת!"',
      'יחד הגיעו לאוצר! {c1} {1:שמח שהיה אמיץ|שמחה שהייתה אמיצה}.',
      '{c1} {1:למד|למדה}: גם כשמפחדים — כדאי לנסות! 💫',
    ],
    panelEmojis: ['😰', '💎', '😟', '💪', '🚧', '🌟', '🏆', '✨'],
    questions: [
      {
        question: 'ממה {c1} {1:פחד|פחדה} בהתחלה?',
        options: ['מכל דבר חדש', 'מהחושך', 'מהמים', 'מהגובה'],
        correctIndex: 0,
      },
      {
        question: 'מה {c2} {2:אמר|אמרה} על אומץ?',
        options: ['שהולכים למרות הפחד', 'שאין מה לפחד', 'שצריך לברוח', 'שהאוצר לא שווה'],
        correctIndex: 0,
      },
      {
        question: 'מה מצאו בסוף?',
        options: ['אוצר', 'ידיד חדש', 'בית', 'פרח'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'generosity',
    theme: 'נדיבות',
    themeEmoji: '🎁',
    panels: [
      '{c1} {e1} {1:מצא|מצאה} {st} {se} ענבים מתוקים ויפים.',
      '{1:רצה|רצתה} לאכול הכל לבד!',
      'אז {2:הגיע|הגיעה} {c2} {e2} {2:ואמר|ואמרה}: "אני כל כך {2:רעב|רעבה}..."',
      '{c1} {1:חשב|חשבה}: "אם אחלוק, יהיה לי פחות..."',
      'אבל {c1} {1:זכר|זכרה} שידידים טובים מחלקים.',
      '{1:הוא חילק|היא חילקה} את הענבים בשווה — חצי לכל אחד.',
      '{c2} {2:אמר|אמרה}: "זה הדבר הטעים ביותר שאכלתי!"',
      '{c1} {1:הרגיש שמח הרבה יותר ממה שהיה אוכל|הרגישה שמחה הרבה יותר ממה שהייתה אוכלת} לבד! 💖',
    ],
    panelEmojis: ['🍇', '😋', '😔', '🤔', '💭', '🍇🍇', '😊', '💖'],
    questions: [
      {
        question: 'מה {c1} {1:מצא|מצאה}?',
        options: ['ענבים', 'אוצר', 'פרחים', 'ספר'],
        correctIndex: 0,
      },
      {
        question: 'מה {c1} {1:עשה|עשתה} בסוף?',
        options: ['{1:חילק|חילקה} את הענבים', '{1:אכל|אכלה} לבד', '{1:הסתיר|הסתירה} את הענבים', '{1:נתן|נתנה} הכל ל{c2}'],
        correctIndex: 0,
      },
      {
        question: 'איך {c1} {1:הרגיש אחרי שחילק|הרגישה אחרי שחילקה}?',
        options: ['{1:שמח|שמחה} מאוד', '{1:עצוב|עצובה}', '{1:כועס|כועסת}', '{1:עייף|עייפה}'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'honesty',
    theme: 'אמת',
    themeEmoji: '💎',
    panels: [
      '{c1} {e1} {1:שיחק|שיחקה} {st} {se} {1:ושבר|ושברה} בטעות כד יפה.',
      '{1:פחד מאוד ואמר|פחדה מאוד ואמרה}: "לא אני עשיתי זאת!"',
      '{c2} {e2} {2:ידע|ידעה} את האמת, אבל {2:שתק ולא אמר|שתקה ולא אמרה} מילה.',
      '{c1} {1:הרגיש|הרגישה} רע כל הלילה ולא {1:הצליח|הצליחה} לישון.',
      'למחרת {c1} {1:הלך|הלכה} אל {c2} {1:ואמר|ואמרה}: "סליחה, אני שברתי."',
      '{c2} {2:אמר|אמרה}: "כל הכבוד שאמרת אמת! זה היה אמיץ!"',
      'יחד {pl:הם|הן} תיקנו את הכד.',
      '{c1} {1:הבין|הבינה}: האמת, גם כשקשה — תמיד עדיפה! 🌟',
    ],
    panelEmojis: ['💔', '😱', '🤫', '😟', '🙏', '👏', '🔧', '🌟'],
    questions: [
      {
        question: 'מה {c1} {1:שבר|שברה}?',
        options: ['כד', 'חלון', 'משחק', 'ספר'],
        correctIndex: 0,
      },
      {
        question: 'מה {c1} {1:אמר|אמרה} בהתחלה?',
        options: ['{1:שלא הוא שבר|שלא היא שברה}', '{1:שהוא מצטער|שהיא מצטערת}', '{1:שהוא לא יודע|שהיא לא יודעת}', '{1:שישלם|שתשלם}'],
        correctIndex: 0,
      },
      {
        question: 'מה {c1} {1:למד|למדה} בסוף?',
        options: ['שהאמת תמיד עדיפה', 'שלשבור זה בסדר', 'שלברוח עוזר', 'ש{c2} {2:כועס|כועסת}'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'teamwork',
    theme: 'שיתוף פעולה',
    themeEmoji: '🤜🤛',
    panels: [
      '{c1} {e1} ו{c2} {e2} חיו {st} {se}.',
      'רצו לבנות בית גדול — אבל {pl:כל אחד עשה מה שהוא רצה|כל אחת עשתה מה שהיא רצתה}.',
      '{c1} {1:בנה|בנתה} קירות לבד, ו{c2} {2:בנה|בנתה} גג לבד — ולא הסכימו כלל.',
      'הגשם ירד והבית שנבנה לבד נפל...',
      'ישבו ביחד ושוחחו. הבינו שצריך לעבוד יחד!',
      'הפעם תכננו ביחד: {c1} {1:בנה|בנתה} ו{c2} {2:עזר|עזרה} בכל שלב.',
      'בנו בית חזק ויפה — שעמד בגשם ובסערה!',
      'למדו: יחד אפשר להשיג יותר ממה שאפשר לבד! 🌈',
    ],
    panelEmojis: ['🏠', '🔨', '🏗️', '🌧️', '💬', '🤝', '🏡', '🌈'],
    questions: [
      {
        question: 'מה {c1} ו{c2} רצו לבנות?',
        options: ['בית', 'גשר', 'ספינה', 'מגדל'],
        correctIndex: 0,
      },
      {
        question: 'למה הבית הראשון נפל?',
        options: ['לא עבדו יחד', 'חסרו חומרים', 'הבית היה קטן', 'נגמר להם הזמן'],
        correctIndex: 0,
      },
      {
        question: 'מה {pl:הם|הן} למדו בסוף?',
        options: ['שיחד אפשר יותר', 'שלא לבנות בגשם', 'שגשם רע', 'ש{c1} בונה טוב יותר'],
        correctIndex: 0,
      },
    ],
  },
];

/** `forSpeech` swaps the character and setting names for their pointed forms (TTS only). */
export function resolveText(text: string, c1: Character, c2: Character, setting: Setting, forSpeech = false): string {
  const nameOf = (x: Character | Setting) => (forSpeech ? x.nameNikud ?? x.name : x.name);
  const pick = (female: boolean | undefined, masc: string, fem: string) => (female ? fem : masc);
  return text
    .replace(/\{1:([^|}]*)\|([^}]*)\}/g, (_, m: string, f: string) => pick(c1.female, m, f))
    .replace(/\{2:([^|}]*)\|([^}]*)\}/g, (_, m: string, f: string) => pick(c2.female, m, f))
    .replace(/\{pl:([^|}]*)\|([^}]*)\}/g, (_, m: string, f: string) => pick(c1.female && c2.female, m, f))
    .replace(/\{c1\}/g, nameOf(c1))
    .replace(/\{c2\}/g, nameOf(c2))
    .replace(/\{e1\}/g, c1.emoji)
    .replace(/\{e2\}/g, c2.emoji)
    .replace(/\{st\}/g, nameOf(setting))
    .replace(/\{se\}/g, setting.emoji);
}
