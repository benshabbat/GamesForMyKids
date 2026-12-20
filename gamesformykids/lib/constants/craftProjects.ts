export interface CraftStep {
  emoji: string;
  instruction: string;
}

export interface CraftProject {
  id: string;
  name: string;
  /** Name with nikud, spoken only (display uses `name`). */
  nameNikud?: string;
  emoji: string;
  color: string;
  materials: string[];
  /** Materials with nikud, parallel to `materials`, spoken only. */
  materialsNikud?: string[];
  steps: CraftStep[];
}

export const CRAFT_PROJECTS: CraftProject[] = [
  {
    id: 'paper-boat',
    name: 'ספינת נייר',
    nameNikud: 'סְפִינַת נְיָיר',
    emoji: '⛵',
    color: 'from-blue-600 to-cyan-700',
    materials: ['דף נייר A4'],
    materialsNikud: ['דף נייר A4'],
    steps: [
      { emoji: '📄', instruction: 'הנח את הנייר לפניך לרוחב על שולחן ישר.' },
      { emoji: '📐', instruction: 'קפל את הנייר לחצי מלמעלה למטה — עכשיו יש לך מלבן.' },
      { emoji: '📐', instruction: 'קפל שוב לחצי כדי לסמן את קו האמצע, ואז פתח חזרה.' },
      { emoji: '📐', instruction: 'קפל את שתי הפינות העליונות לכיוון קו האמצע — תקבל צורת חץ.' },
      { emoji: '🎩', instruction: 'קפל את הפס התחתון כלפי מעלה, פעם מצד אחד ופעם מהצד השני — יצא לך כובע נייר!' },
      { emoji: '🔷', instruction: 'פתח את הכובע מלמטה ולחץ את שני הצדדים זה אל זה — עכשיו יש לך ריבוע.' },
      { emoji: '🔺', instruction: 'קפל את הפינה התחתונה של הריבוע כלפי מעלה, מכל צד — תקבל משולש.' },
      { emoji: '🔷', instruction: 'פתח שוב את המשולש מלמטה ולחץ אותו לריבוע קטן.' },
      { emoji: '⛵', instruction: 'משוך בעדינות את שתי הפינות העליונות החוצה — כל הכבוד! הסירה שלך מוכנה!' },
    ],
  },
  {
    id: 'greeting-card',
    name: 'כרטיס ברכה',
    nameNikud: 'כַּרְטִיס בְּרָכָה',
    emoji: '💌',
    color: 'from-pink-600 to-rose-700',
    materials: ['נייר צבעוני', 'עפרונות צבעוניים', 'מדבקות'],
    materialsNikud: ['נְיָיר צִבְעוֹנִי', 'עֲפָרוֹנוֹת צִבְעוֹנִיִּים', 'מַדְבֵּקוֹת'],
    steps: [
      { emoji: '📄', instruction: 'קח גיליון נייר צבעוני וקפל אותו לחצי — זו הכריכה של הכרטיס.' },
      { emoji: '🎨', instruction: 'צייר ציור יפה על הכריכה — פרח, לב, כוכב — מה שתרצה!' },
      { emoji: '✏️', instruction: 'פתח את הכרטיס וכתוב את שם המקבל בצד הימני בפנים.' },
      { emoji: '💌', instruction: 'כתוב מסר אישי — "אני אוהב אותך", "שתהיה בריא", או כל דבר מהלב.' },
      { emoji: '🌟', instruction: 'קשט עם מדבקות ועיצובים צבעוניים — הכרטיס שלך מוכן לשליחה!' },
    ],
  },
  {
    id: 'sock-puppet',
    name: 'בובת גרב',
    nameNikud: 'בֻּבַּת גֶּרֶב',
    emoji: '🧦',
    color: 'from-orange-700 to-amber-700',
    materials: ['גרב ישנה', 'עיניים מלאכותיות או כפתורים', 'נייר אדום', 'חוטי צמר', 'דבק', 'מספריים'],
    materialsNikud: ['גֶּרֶב יְשָׁנָה', 'עֵינַיִם מְלָאכוּתִיּוֹת אוֹ כַּפְתּוֹרִים', 'נְיָיר אָדֹם', 'חוּטֵי צֶמֶר', 'דֶּבֶק', 'מִסְפָּרַיִם'],
    steps: [
      { emoji: '🧦', instruction: 'הכנס את ידך לתוך הגרב — אצבעות כלפי הקצה, האגודל למטה.' },
      { emoji: '👁️', instruction: 'הדבק שתי עיניים מלאכותיות או שני כפתורים לחלק העליון.' },
      { emoji: '👄', instruction: 'גזור (בעזרת מבוגר) פס אדום מנייר וצור פה — הדבק אותו מתחת לעיניים.' },
      { emoji: '👃', instruction: 'הוסף אף עגול מנייר או כפתור קטן מעל הפה.' },
      { emoji: '💇', instruction: 'צור שיער מחתיכות חוט צבעוניות — הדבק אותן בחלק העליון של הגרב.' },
      { emoji: '🎭', instruction: 'תן לבובה שם! עכשיו שחק בה וצור הצגה לכל המשפחה!' },
    ],
  },
  {
    id: 'window-art',
    name: 'קישוט חלון',
    nameNikud: 'קִשּׁוּט חַלּוֹן',
    emoji: '🌈',
    color: 'from-violet-600 to-purple-700',
    materials: ['נייר אורז שקוף', 'צבעי מים', 'נייר דבק שקוף', 'מספריים'],
    materialsNikud: ['נְיַיר אֹרֶז שָׁקוּף', 'צִבְעֵי מַיִם', 'נְיַיר דֶּבֶק שָׁקוּף', 'מִסְפָּרַיִם'],
    steps: [
      { emoji: '🎨', instruction: 'הכן נייר אורז שקוף לפניך על שטח נקי.' },
      { emoji: '🖌️', instruction: 'צבע צורות יפות בצבעי מים — כוכבים, לבבות, פרחים, קשת.' },
      { emoji: '☀️', instruction: 'המתן בסבלנות עד שהצבע יתייבש לגמרי.' },
      { emoji: '✂️', instruction: 'גזור את הצורות בזהירות עם מספריים — בקש עזרה ממבוגר.' },
      { emoji: '🌈', instruction: 'הצמד לחלון עם נייר דבק שקוף — אור השמש יגרום לצורות לזהור!' },
    ],
  },
  {
    id: 'bookmark',
    name: 'סימנייה',
    nameNikud: 'סִימָנִיָּה',
    emoji: '📚',
    color: 'from-emerald-700 to-green-700',
    materials: ['קרטון', 'עפרונות צבעוניים', 'מספריים'],
    materialsNikud: ['קַרְטוֹן', 'עֲפָרוֹנוֹת צִבְעוֹנִיִּים', 'מִסְפָּרַיִם'],
    steps: [
      { emoji: '✂️', instruction: 'גזור (בעזרת מבוגר) פס קרטון ברוחב 5 ס"מ ואורך 20 ס"מ.' },
      { emoji: '🎨', instruction: 'צבע את הרקע בצבע האהוב עליך.' },
      { emoji: '✏️', instruction: 'צייר ציור יפה — בעל חיים, נוף, פרח — מה שאתה אוהב!' },
      { emoji: '📝', instruction: 'כתוב את שמך או מסר: "אני אוהב לקרוא! 📖"' },
      { emoji: '📚', instruction: 'הסימנייה שלך מוכנה! הכנס אותה לספר האהוב עליך.' },
    ],
  },
];
