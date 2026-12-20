// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { OfflineBanner } from '@/components/ui/OfflineBanner';

const VAR = '--gfk-offline-bar-h';

afterEach(() => {
  document.documentElement.style.removeProperty(VAR);
});

describe('OfflineBanner', () => {
  it('renders nothing and reserves no space while online', () => {
    render(<OfflineBanner />);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(document.documentElement.style.getPropertyValue(VAR)).toBe('');
  });

  it('pins to the bottom and publishes its height while offline, then clears it', () => {
    render(<OfflineBanner />);
    act(() => { window.dispatchEvent(new Event('offline')); });

    const banner = screen.getByRole('alert');
    expect(banner.className).toContain('bottom-0');
    expect(banner.className).not.toContain('top-0');
    expect(document.documentElement.style.getPropertyValue(VAR)).toContain('2rem');

    act(() => { window.dispatchEvent(new Event('online')); });
    expect(screen.queryByRole('alert')).toBeNull();
    expect(document.documentElement.style.getPropertyValue(VAR)).toBe('');
  });
});
