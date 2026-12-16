// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { ColorblindSection } from '@/components/settings/ColorblindSection';
import { DyslexiaSection } from '@/components/settings/DyslexiaSection';

beforeEach(() => {
  cleanup();
  localStorage.clear();
  for (const key of ['colorblind', 'reducedMotion', 'highContrast', 'dyslexiaMode']) delete document.documentElement.dataset[key];
});

describe('settings accessibility sections', () => {
  it('renders one switch per mode, off by default', () => {
    render(<><ColorblindSection /><DyslexiaSection /></>);
    const switches = screen.getAllByRole('switch');
    expect(switches).toHaveLength(4);
    for (const s of switches) expect(s.getAttribute('aria-checked')).toBe('false');
  });

  it('toggles high contrast and dyslexia on <html> and in storage', () => {
    render(<><ColorblindSection /><DyslexiaSection /></>);
    fireEvent.click(screen.getByRole('switch', { name: 'הפעל ניגודיות גבוהה' }));
    fireEvent.click(screen.getByRole('switch', { name: 'הפעל מצב קריאה לדיסלקציה' }));

    expect(screen.getByRole('switch', { name: 'הפעל ניגודיות גבוהה' }).getAttribute('aria-checked')).toBe('true');
    expect(document.documentElement.dataset.highContrast).toBe('true');
    expect(document.documentElement.dataset.dyslexiaMode).toBe('true');
    expect(localStorage.getItem('gfk_high_contrast')).toBe('true');
    expect(localStorage.getItem('gfk_dyslexia_mode')).toBe('true');
  });
});
