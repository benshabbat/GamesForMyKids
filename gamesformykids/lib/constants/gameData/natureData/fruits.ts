import { BaseGameItem } from "@/lib/types/core/base";
import { createItemsList } from "@/lib/constants/core";

export const FRUITS: Record<string, BaseGameItem> = {
  APPLE: { name: "apple", hebrew: "תפוח", hebrewNikud: "תַּפּוּחַ", english: "Apple", emoji: "🍎", color: "bg-red-500", funFact: "יש יותר מ-7,500 זנים של תפוחים בעולם!" },
  BANANA: { name: "banana", hebrew: "בננה", hebrewNikud: "בָּנָנָה", english: "Banana", emoji: "🍌", color: "bg-yellow-500", funFact: "בננה מכילה אשלגן שעוזר לשרירים שלנו!" },
  ORANGE: { name: "orange", hebrew: "תפוז", hebrewNikud: "תַּפּוּז", english: "Orange", emoji: "🍊", color: "bg-orange-500", funFact: "תפוז אחד מכיל את כל הוויטמין C שאנו צריכים ביום!" },
  GRAPES: { name: "grapes", hebrew: "ענבים", hebrewNikud: "עֲנָבִים", english: "Grapes", emoji: "🍇", color: "bg-purple-500", funFact: "צימוק הוא ענב מיובש — מכל ענב יוצא צימוק אחד!" },
  STRAWBERRY: { name: "strawberry", hebrew: "תות", hebrewNikud: "תּוּת", english: "Strawberry", emoji: "🍓", color: "bg-pink-500", funFact: "לתות יש כ-200 זרעים קטנים — וכולם נמצאים מבחוץ!" },
  WATERMELON: { name: "watermelon", hebrew: "אבטיח", hebrewNikud: "אֲבַטִּיחַ", english: "Watermelon", emoji: "🍉", color: "bg-green-500", funFact: "אבטיח מורכב מ-92% מים — אידיאלי לקיץ!" },
  PEACH: { name: "peach", hebrew: "אפרסק", hebrewNikud: "אֲפַרְסֵק", english: "Peach", emoji: "🍑", color: "bg-orange-400", funFact: "אפרסק קרוב משפחה של השקד והשזיף!" },
  PEAR: { name: "pear", hebrew: "אגס", hebrewNikud: "אַגָּס", english: "Pear", emoji: "🍐", color: "bg-green-400", funFact: "אגס מבשיל מבפנים החוצה — לכן בודקים אם הוא רך ליד העוקץ!" },
  PINEAPPLE: { name: "pineapple", hebrew: "אננס", hebrewNikud: "אֲנָנָס", english: "Pineapple", emoji: "🍍", color: "bg-yellow-600", funFact: "אננס לוקח שנתיים לגדול מזרע לפרי!" },
  CHERRY: { name: "cherry", hebrew: "דובדבן", hebrewNikud: "דֻּבְדְּבָן", english: "Cherry", emoji: "🍒", color: "bg-red-600", funFact: "עץ דובדבן יכול לחיות 100 שנה ויותר!" },
};

export const ALL_FRUITS = createItemsList(FRUITS);
