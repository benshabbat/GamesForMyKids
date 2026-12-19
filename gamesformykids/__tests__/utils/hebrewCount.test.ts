import { describe, it, expect } from 'vitest';
import { countNoun, type CountableNoun } from '@/lib/utils/speech/hebrewCount';

const apple: CountableNoun = { one: 'תַּפּוּחַ', many: 'תַּפּוּחִים', feminine: false };
const candy: CountableNoun = { one: 'סֻכָּרִיָּה', many: 'סֻכָּרִיּוֹת', feminine: true };

describe('countNoun', () => {
  it('puts one after the singular noun', () => {
    expect(countNoun(1, apple)).toBe('תַּפּוּחַ אֶחָד');
    expect(countNoun(1, candy)).toBe('סֻכָּרִיָּה אַחַת');
  });

  it('uses the construct form for two', () => {
    expect(countNoun(2, apple)).toBe('שְׁנֵי תַּפּוּחִים');
    expect(countNoun(2, candy)).toBe('שְׁתֵּי סֻכָּרִיּוֹת');
  });

  it('agrees in gender from 3 to 19', () => {
    expect(countNoun(3, apple)).toBe('שְׁלוֹשָׁה תַּפּוּחִים');
    expect(countNoun(3, candy)).toBe('שָׁלוֹשׁ סֻכָּרִיּוֹת');
    expect(countNoun(15, apple)).toBe('חֲמִשָּׁה עָשָׂר תַּפּוּחִים');
    expect(countNoun(15, candy)).toBe('חֲמֵשׁ עֶשְׂרֵה סֻכָּרִיּוֹת');
  });

  it('reads 20 and above as tens and units', () => {
    expect(countNoun(20, apple)).toBe('עֶשְׂרִים תַּפּוּחִים');
    expect(countNoun(23, apple)).toBe('עֶשְׂרִים וּשְׁלוֹשָׁה תַּפּוּחִים');
    expect(countNoun(23, candy)).toBe('עֶשְׂרִים וְשָׁלוֹשׁ סֻכָּרִיּוֹת');
    expect(countNoun(40, candy)).toBe('אַרְבָּעִים סֻכָּרִיּוֹת');
  });

  it('never leaves a digit for the numbers the math game uses (0–40)', () => {
    for (let n = 0; n <= 40; n++) {
      expect(countNoun(n, apple)).not.toMatch(/\d/);
      expect(countNoun(n, candy)).not.toMatch(/\d/);
    }
  });
});
