---
name: hebrew-content-conventions
description: This skill should be used whenever writing or editing Hebrew game content in GamesForMyKids — new `BaseGameItem` entries in `lib/constants/gameData/`, quiz question data in `lib/quiz/data/`, word-to-nikud maps, or any text a child will hear read aloud via TTS. Triggers on tasks like "add game data", "add items for the X game", "write questions for the quiz", or "fix pronunciation". Covers the `hebrewNikud` field, the shared `HEBREW_WORD_NIKUD` dictionary, and content-quality rules for a K-2 audience.
---

# Hebrew Content Conventions — GamesForMyKids

All game text is read aloud by a browser TTS engine to young (K-2) children. Hebrew without vowel points (nikud) is frequently mispronounced by TTS — this skill exists to get pronunciation right the first time instead of relying on the reactive `/pronunciation-qa` audit to catch it later.

## The `BaseGameItem` shape

Defined in `lib/types/core/base.ts`. Core fields for any new item:

```typescript
{
  name: string;        // stable English/kebab identifier — used as the lookup key everywhere
  hebrew: string;       // display text, plain (no nikud)
  english: string;      // English display text
  emoji?: string;
  color?: string;        // Tailwind gradient class, e.g. "bg-gradient-to-br from-blue-400 to-blue-600"
  sound?: number[];      // optional tone sequence for a custom sound effect
  hebrewNikud?: string;  // Hebrew WITH vowel points, used only for TTS disambiguation
}
```

`hebrewNikud` exists specifically so `hebrew` can stay clean for display while TTS gets an unambiguous pronunciation. Add `hebrewNikud` whenever the plain `hebrew` word is a homograph, a loanword, or anything a TTS engine is likely to stress incorrectly (rule of thumb: words over ~4 characters or with irregular vowel patterns).

## Where the spoken form comes from — no pronunciation map to write

Card games need no `_PRONUNCIATIONS` map: `useGenericGame` speaks each item's `hebrewNikud` (falling back to `hebrew`), keyed by `name`. So the only thing to author is `hebrewNikud` on the items that need it. Don't add a `_PRONUNCIATIONS` export to a `gameData` file — nothing reads it.

For a word a custom game speaks outside a `BaseGameItem` (crossword answers, shelf items, recipe words), add it once to `HEBREW_WORD_NIKUD` in `lib/constants/hebrewWords.ts` and build the game's map with `wordNikudMap(words)`. For spoken numbers use `numberWord` / `countNoun` from `lib/utils/speech/hebrewCount.ts`.

## Content-quality rules

- **`name` is a stable key** — used in `gameItemsMap.ts`, quiz data, registry entries, and pronunciation lookups. Never rename an existing item's `name`; add a new item instead.
- **Minimum item counts** — Style A card games: ~8 items minimum. Quiz styles (B/C/E): 10 questions minimum. Below this, difficulty scaling and challenge-uniqueness logic in the shared hooks degrade.
- **Emoji required for card items** — the UI falls back to a generic placeholder without one, which reads as broken to a child.
- **Quiz `wrongOptions`** must be plausible-but-clearly-wrong for the target age group, and must not accidentally duplicate the correct `answer` string.
- **RTL-safe text only** — don't embed LTR strings (raw English brand names, numbers with units) inside a Hebrew sentence without checking it renders correctly RTL; prefer keeping English terms in their own field (`english`) rather than inline in `hebrew`.

## After writing content

Run `/pronunciation-qa` (optionally scoped to the new file) to catch orphan pronunciation keys and items with likely-mispronounced Hebrew that are still missing `hebrewNikud`. Run `/quiz-validator` for new quiz data to catch structural issues (duplicate answers, malformed `wrongOptions`, etc.).
