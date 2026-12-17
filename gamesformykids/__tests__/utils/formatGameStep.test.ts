import { describe, it, expect } from 'vitest';
import { formatGameStep } from '@/lib/utils/game/formatGameStep';

describe('formatGameStep', () => {
  it('keeps the step verb and drops the number', () => {
    expect(formatGameStep({ title: '3. תלחץ', description: 'על החפץ הנכון' })).toBe('תלחץ על החפץ הנכון');
    expect(formatGameStep({ title: '1. תשמע', description: 'איזה חפץ בבית אני אומר' })).toBe('תשמע איזה חפץ בבית אני אומר');
  });

  it('uses a colon when the description is already a command', () => {
    expect(formatGameStep({ title: '3. תבחר', description: 'לחץ על הזמן הנכון' })).toBe('תבחר: לחץ על הזמן הנכון');
  });

  it('uses a colon after a noun title', () => {
    expect(formatGameStep({ title: '5. ניקוד', description: 'שורה מלאה נותנת נקודות' })).toBe('ניקוד: שורה מלאה נותנת נקודות');
  });

  it('falls back to whichever part exists', () => {
    expect(formatGameStep({ title: '', description: 'על החפץ הנכון' })).toBe('על החפץ הנכון');
    expect(formatGameStep({ title: '2. תחשוב', description: '' })).toBe('תחשוב');
    expect(formatGameStep({ title: '', description: '', stepText: 'גרור את הצורה' })).toBe('גרור את הצורה');
  });
});
