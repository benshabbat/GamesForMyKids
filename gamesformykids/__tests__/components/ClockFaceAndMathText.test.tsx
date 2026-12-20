// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import ClockFace from '@/components/game/quiz/screens/ClockFace';
import { MathText } from '@/components/game/shared/MathText';
import { riddlesConfig } from '@/lib/quiz/configs/knowledge';

afterEach(cleanup);

const numeral = (container: HTMLElement, n: string) => {
  const t = [...container.querySelectorAll('text')].find(el => el.textContent === n)!;
  return { x: Number(t.getAttribute('x')), y: Number(t.getAttribute('y')) };
};

describe('ClockFace', () => {
  it('puts 12 at the top, 3 on the right, 6 at the bottom and 9 on the left', () => {
    const { container } = render(<ClockFace hour={3} minute={0} />);
    const at = (n: string) => numeral(container, n);
    expect(at('12').y).toBeLessThan(50);
    expect(at('12').x).toBeCloseTo(100);
    expect(at('3').x).toBeGreaterThan(150);
    expect(at('6').y).toBeGreaterThan(150);
    expect(at('9').x).toBeLessThan(50);
  });

  it('points the minute hand at 12 on the hour, toward the 12 numeral', () => {
    const { container } = render(<ClockFace hour={7} minute={0} />);
    const minuteHand = container.querySelectorAll('line[stroke="#334155"]')[0]!;
    expect(Number(minuteHand.getAttribute('x2'))).toBeCloseTo(100);
    expect(Number(minuteHand.getAttribute('y2'))).toBeLessThan(numeral(container, '12').y + 40);
  });
});

describe('MathText', () => {
  it('keeps each expression in left-to-right order inside Hebrew text', () => {
    const { container } = render(<p><MathText text="כמה זה 9 - 3 = ?" /></p>);
    const eq = [...container.querySelectorAll('span')].find(s => s.textContent === '9 - 3 = ?');
    expect(eq).toBeTruthy();
    expect(container.textContent).toBe('כמה זה 9 - 3 = ?');
  });

  it('leaves text without an expression as plain text', () => {
    const { container } = render(<p><MathText text="איזה צבע השמיים?" /></p>);
    expect(container.querySelector('span')).toBeNull();
  });
});

describe('riddles question card', () => {
  it('does not show the emoji that pictures the answer', () => {
    for (const q of riddlesConfig.questions) {
      const { container, unmount } = render(<>{riddlesConfig.renderQuestion(q)}</>);
      expect(container.textContent).not.toContain(q.emoji);
      unmount();
    }
  });
});
