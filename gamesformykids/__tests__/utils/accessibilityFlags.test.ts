// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import {
  ACCESSIBILITY_BOOT_SCRIPT,
  ACCESSIBILITY_FLAGS,
  isAccessibilityFlagOn,
  setAccessibilityFlag,
} from '@/lib/utils/accessibilityFlags';
import { useAccessibilityFlag } from '@/hooks/shared/app/useAccessibilityFlag';

const html = document.documentElement;

function mockOsReducedMotion(matches: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: matches && query.includes('reduce'), media: query }));
}

function runBootScript() {
  new Function(ACCESSIBILITY_BOOT_SCRIPT)();
}

beforeEach(() => {
  localStorage.clear();
  for (const { datasetKey } of Object.values(ACCESSIBILITY_FLAGS)) delete html.dataset[datasetKey];
  mockOsReducedMotion(false);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ACCESSIBILITY_BOOT_SCRIPT', () => {
  it('restores every stored mode onto <html>, high contrast and dyslexia included', () => {
    for (const { storageKey } of Object.values(ACCESSIBILITY_FLAGS)) localStorage.setItem(storageKey, 'true');
    runBootScript();
    expect(html.dataset.colorblind).toBe('true');
    expect(html.dataset.reducedMotion).toBe('true');
    expect(html.dataset.highContrast).toBe('true');
    expect(html.dataset.dyslexiaMode).toBe('true');
  });

  it('leaves modes off when nothing is stored', () => {
    runBootScript();
    for (const flag of Object.keys(ACCESSIBILITY_FLAGS) as (keyof typeof ACCESSIBILITY_FLAGS)[]) {
      expect(isAccessibilityFlagOn(flag)).toBe(false);
    }
  });

  it('turns reduced motion on from the OS preference alone', () => {
    mockOsReducedMotion(true);
    runBootScript();
    expect(html.dataset.reducedMotion).toBe('true');
    expect(html.dataset.colorblind).toBeUndefined();
  });

  it('still restores the other modes when matchMedia is unavailable', () => {
    vi.stubGlobal('matchMedia', undefined);
    localStorage.setItem(ACCESSIBILITY_FLAGS.dyslexiaMode.storageKey, 'true');
    runBootScript();
    expect(html.dataset.dyslexiaMode).toBe('true');
  });
});

describe('setAccessibilityFlag', () => {
  it('applies the mode to <html> and persists it, and clears both when turned off', () => {
    setAccessibilityFlag('highContrast', true);
    expect(html.dataset.highContrast).toBe('true');
    expect(localStorage.getItem('gfk_high_contrast')).toBe('true');

    setAccessibilityFlag('highContrast', false);
    expect(html.dataset.highContrast).toBe('');
    expect(localStorage.getItem('gfk_high_contrast')).toBeNull();
  });
});

describe('useAccessibilityFlag', () => {
  it('reads the live flag and keeps two switches for the same mode in step', () => {
    const a = renderHook(() => useAccessibilityFlag('colorblind'));
    const b = renderHook(() => useAccessibilityFlag('colorblind'));
    expect(a.result.current[0]).toBe(false);

    act(() => a.result.current[1]());
    expect(a.result.current[0]).toBe(true);
    expect(b.result.current[0]).toBe(true);
    expect(localStorage.getItem('gfk_colorblind')).toBe('true');

    act(() => b.result.current[1]());
    expect(a.result.current[0]).toBe(false);
  });
});
