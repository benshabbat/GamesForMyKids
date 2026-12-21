/**
 * נתוני המשחקים - דינוזאורים ופרהיסטוריה
 */

import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

/**
 * ===============================================
 * נתוני דינוזאורים פופולריים
 * ===============================================
 */
const DINOSAURS_CONSTANTS: Record<string, BaseGameItem> = {
  TRICERATOPS: { name: "triceratops", hebrew: "טריצרטופס", hebrewNikud: "טְרִיצֶרָטוֹפְּס", english: "Triceratops", emoji: "🦕", color: "bg-green-600", sound: [440, 550, 660], funFact: "לטריצרטופס היו שלוש קרניים ומגן עצום על הראש!" },
  TYRANNOSAURUS: { name: "tyrannosaurus", hebrew: "טירנוזאורוס רקס", hebrewNikud: "טִירָנוֹזָאוּרוּס רֶקְס", english: "Tyrannosaurus Rex", emoji: "🦖", color: "bg-red-600", sound: [392, 494, 587], funFact: "ל-T-Rex היו שיניים באורך 30 ס\"מ!" },
  STEGOSAURUS: { name: "stegosaurus", hebrew: "סטגוזאורוס", hebrewNikud: "סְטֶגוֹזָאוּרוּס", english: "Stegosaurus", emoji: "🦕", color: "bg-orange-600", sound: [349, 440, 523], funFact: "למרות גודלו, מוח הסטגוזאורוס היה קטן כאגוז מלך!" },
  BRACHIOSAURUS: { name: "brachiosaurus", hebrew: "ברכיוזאורוס", hebrewNikud: "בְּרַכְיוֹזָאוּרוּס", english: "Brachiosaurus", emoji: "🦕", color: "bg-amber-700", sound: [523, 659, 784], funFact: "הברכיוזאורוס היה גבוה כמו בניין בן 4 קומות!" },
  VELOCIRAPTOR: { name: "velociraptor", hebrew: "ולוסירפטור", hebrewNikud: "וֶלוֹסִירַפְּטוֹר", english: "Velociraptor", emoji: "🦖", color: "bg-gray-700", sound: [294, 370, 440], funFact: "הולוסירפטור האמיתי היה קטן בערך כמו תרנגול הודו — לא כמו בסרטים!" },
  DIPLODOCUS: { name: "diplodocus", hebrew: "דיפלודוקוס", hebrewNikud: "דִּיפְּלוֹדוֹקוּס", english: "Diplodocus", emoji: "🦕", color: "bg-green-500", sound: [330, 415, 494], funFact: "הדיפלודוקוס היה מהדינוזאורים הארוכים ביותר — 27 מטר!" },
  PTERANODON: { name: "pteranodon", hebrew: "פטרנודון", hebrewNikud: "פְּטֶרָנוֹדוֹן", english: "Pteranodon", emoji: "🦅", color: "bg-blue-500", sound: [587, 698, 784], funFact: "הפטרנודון לא דינוזאור — זוחל מעופף שחי באותה תקופה!" },
  ANKYLOSAURUS: { name: "ankylosaurus", hebrew: "אנקילוזאורוס", hebrewNikud: "אַנְקִילוֹזָאוּרוּס", english: "Ankylosaurus", emoji: "🦕", color: "bg-gray-600", sound: [196, 247, 294], funFact: "האנקילוזאורוס היה מכוסה שריון עצם כמו טנק חי!" },
  SPINOSAURUS: { name: "spinosaurus", hebrew: "ספינוזאורוס", hebrewNikud: "סְפִּינוֹזָאוּרוּס", english: "Spinosaurus", emoji: "🦖", color: "bg-purple-600", sound: [659, 831, 988], funFact: "הספינוזאורוס היה גדול מהטירנוזאורוס רקס!" },
  ALLOSAURUS: { name: "allosaurus", hebrew: "אלוזאורוס", hebrewNikud: "אָלוֹזָאוּרוּס", english: "Allosaurus", emoji: "🦖", color: "bg-red-500", sound: [277, 349, 415], funFact: "האלוזאורוס צד טרף הרבה לפני הטירנוזאורוס — לפני 150 מיליון שנה!" },
  PARASAUROLOPHUS: { name: "parasaurolophus", hebrew: "פרזאורולופוס", hebrewNikud: "פָּרָזָאוּרוֹלוֹפוּס", english: "Parasaurolophus", emoji: "🦕", color: "bg-yellow-500", sound: [415, 523, 622], funFact: "הציצית הארוכה על ראש הפרזאורולופוס הפיקה צלילים כמו חצוצרה!" },
  COMPSOGNATHUS: { name: "compsognathus", hebrew: "קומפסוגנתוס", hebrewNikud: "קוֹמְפְּסוֹגְנָתוּס", english: "Compsognathus", emoji: "🦖", color: "bg-green-300", sound: [220, 277, 330], funFact: "הקומפסוגנתוס היה אחד הדינוזאורים הקטנים — בגודל תרנגול!" },
};

// ייצוא רשימות והגדרות
export const DINOSAURS_ITEMS = createItemsList(DINOSAURS_CONSTANTS);

