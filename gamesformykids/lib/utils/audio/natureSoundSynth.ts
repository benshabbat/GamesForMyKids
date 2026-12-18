/**
 * ===============================================
 * צלילי טבע סינתטיים — Web Audio API
 * ===============================================
 *
 * ממשק ציבורי: playNatureSound(itemName, audioContext)
 *
 * הלוגיקה פוצלה לתת-מודולים:
 *   natureSounds/helpers.ts — createWhiteNoiseBuffer, wait
 *   natureSounds/sounds.ts  — 10 synth functions + SYNTH_MAP
 */

import { SYNTH_MAP } from "./natureSounds/sounds";
import { getSoundContext } from "./audioContext";

/**
 * משמיע צליל טבע סינתטי לפי שם הפריט.
 * אם אין מיפוי לשם הזה, או שהשמע כבוי, אין צליל (ללא שגיאה).
 */
export async function playNatureSound(
  itemName: string,
  audioContext?: AudioContext | null,
): Promise<void> {
  const synth = SYNTH_MAP[itemName];
  const ctx = getSoundContext(audioContext);
  if (!synth || !ctx) return;
  await synth(ctx);
}