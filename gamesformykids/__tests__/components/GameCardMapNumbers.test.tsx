// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { GameCardMap } from '@/components/shared/GameCardMap';
import type { BaseGameItem } from '@/lib/types/core/base';

afterEach(cleanup);

// Counting and math options are bare numbers with no emoji (useNumericQuizRuntime's toOptionItem).
const option = (n: number): BaseGameItem => ({ name: String(n), hebrew: String(n), english: String(n), emoji: '', color: '#06b6d4' });

describe('number answer cards', () => {
  it('counting cards show their number', () => {
    const Card = GameCardMap.counting!;
    const { container } = render(<Card item={option(3)} onClick={() => {}} />);
    expect(container.textContent).toBe('3');
  });

  it('math cards show their number', () => {
    const Card = GameCardMap.math!;
    const { container } = render(<Card item={option(4)} onClick={() => {}} />);
    expect(container.textContent?.startsWith('4')).toBe(true);
  });
});
