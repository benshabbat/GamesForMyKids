import type { GameStep } from '@/lib/types/components/game';

const LEADING_NUMBER = /^\s*\d+[.)]\s*/;
// Descriptions that are already a full command ("לחץ על…", "שמע את…").
const STARTS_WITH_COMMAND = /^(לחץ|לחצו|שמע|שמעו|נסה|נסו|סובב|עשה|מלא|בחר|בחרו|גרור|הקשב)(?=\s|$)/;

/**
 * Turns a how-to-play step into one sentence, e.g.
 * { title: "3. תלחץ", description: "על החפץ הנכון" } → "תלחץ על החפץ הנכון".
 *
 * The start screen numbers the steps itself, so the "3." prefix goes. The title
 * verb has to stay: without it "על החפץ הנכון" means nothing.
 */
export function formatGameStep(step: Pick<GameStep, 'title' | 'description' | 'stepText'>): string {
  const text = (step.description || step.stepText || '').trim();
  const lead = (step.title ?? '').replace(LEADING_NUMBER, '').trim();
  if (!lead) return text;
  if (!text) return lead;
  // "תלחץ על החפץ" reads as one sentence; a noun ("ניקוד") or a description
  // that is already a command ("לחץ על…") reads better after a colon.
  const joinsAsSentence = lead.startsWith('ת') && !STARTS_WITH_COMMAND.test(text);
  return joinsAsSentence ? `${lead} ${text}` : `${lead}: ${text}`;
}
