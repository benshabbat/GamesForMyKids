// A run of emoji: pictographs with their variation selectors, skin tones, joiners and keycaps, or flags.
const EMOJI_RUN = String.raw`(?:\p{Regional_Indicator}{2}|[\p{Extended_Pictographic}\p{Emoji_Modifier}\uFE0F\u200D\u20E3])+`;
const LEADING = new RegExp(String.raw`^\s*(${EMOJI_RUN})\s*`, 'u');
const TRAILING = new RegExp(String.raw`\s*(${EMOJI_RUN})\s*$`, 'u');

/**
 * Game config titles frame the name with emoji ("🐶 משחק חיות 🐱"). The card shows the emoji
 * large above the name instead, so this splits them: { emoji: "🐶", text: "משחק חיות" }.
 * A title with no emoji keeps its text and gets `fallback`.
 */
export function splitTitleEmoji(title: string, fallback = '🎮'): { emoji: string; text: string } {
  const lead = title.match(LEADING);
  const rest = lead ? title.slice(lead[0].length) : title;
  const trail = rest.match(TRAILING);
  const text = (trail ? rest.slice(0, trail.index) : rest).trim();
  return { emoji: lead?.[1] ?? trail?.[1] ?? fallback, text: text || title.trim() };
}
