import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const VEGETABLES: Record<string, BaseGameItem> = {
  CARROT: { name: "carrot", hebrew: "גזר", hebrewNikud: "גֶּזֶר", english: "Carrot", emoji: "🥕", color: "bg-orange-500", funFact: "גזר היה במקור סגול — הגזר הכתום פותח בהולנד!" },
  TOMATO: { name: "tomato", hebrew: "עגבנייה", hebrewNikud: "עַגְבָנִיָּה", english: "Tomato", emoji: "🍅", color: "bg-red-500", funFact: "עגבנייה היא פרי, לא ירק — יש בה זרעים!" },
  CUCUMBER: { name: "cucumber", hebrew: "מלפפון", hebrewNikud: "מְלָפְפוֹן", english: "Cucumber", emoji: "🥒", color: "bg-green-500", funFact: "מלפפון מורכב מ-96% מים — אחד הירקות הרעננים ביותר!" },
  PEPPER: { name: "pepper", hebrew: "פלפל", hebrewNikud: "פִּלְפֵּל", english: "Pepper", emoji: "🫑", color: "bg-green-600", funFact: "פלפל אדום מכיל יותר ויטמין C מתפוז!" },
  ONION: { name: "onion", hebrew: "בצל", hebrewNikud: "בָּצָל", english: "Onion", emoji: "🧅", color: "bg-yellow-600", funFact: "בצל גורם לדמעות כי הוא משחרר גז שמגרה את העיניים!" },
  LETTUCE: { name: "lettuce", hebrew: "חסה", hebrewNikud: "חַסָּה", english: "Lettuce", emoji: "🥬", color: "bg-green-400", funFact: "חסה גדלה בתוך 45 ימים בלבד!" },
  POTATO: { name: "potato", hebrew: "תפוח אדמה", hebrewNikud: "תַּפּוּחַ אֲדָמָה", english: "Potato", emoji: "🥔", color: "bg-amber-600", funFact: "תפוח אדמה גדל מתחת לאדמה — אבל הוא לא שורש, הוא פקעת שאוגרת מזון!" },
  CORN: { name: "corn", hebrew: "תירס", hebrewNikud: "תִּירָס", english: "Corn", emoji: "🌽", color: "bg-yellow-500", funFact: "בקלח תירס יש בערך 800 גרגרים!" },
};

export const ALL_VEGETABLES = createItemsList(VEGETABLES);
