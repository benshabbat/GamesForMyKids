import { describe, it, expect } from 'vitest';
import { countLabel, joinWithAnd } from '@/lib/utils/hebrewText';

const DAYS = { one: 'יום אחד', two: 'יומיים', many: 'ימים' };
const WORDS = { one: 'מילה אחת', many: 'מילים' };

describe('countLabel', () => {
  it('uses the singular phrase for one, never "1 ימים"', () => {
    expect(countLabel(1, DAYS)).toBe('יום אחד');
    expect(countLabel(1, WORDS)).toBe('מילה אחת');
  });

  it('uses the dual form for two when the noun has one', () => {
    expect(countLabel(2, DAYS)).toBe('יומיים');
    expect(countLabel(2, WORDS)).toBe('2 מילים');
  });

  it('writes the digit and the plural from three on, and for zero', () => {
    expect(countLabel(3, DAYS)).toBe('3 ימים');
    expect(countLabel(0, WORDS)).toBe('0 מילים');
  });
});

describe('joinWithAnd', () => {
  it('attaches ו to a word and hyphenates it before a digit', () => {
    expect(joinWithAnd('שעה', 'דקה אחת')).toBe('שעה ודקה אחת');
    expect(joinWithAnd('שעתיים', '5 דקות')).toBe('שעתיים ו-5 דקות');
  });
});
