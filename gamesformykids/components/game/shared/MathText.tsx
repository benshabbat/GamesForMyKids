import { Fragment } from 'react';
import { Equation } from './Equation';

// Digits joined by arithmetic signs: "9 - 3", "24 ÷ 4", "3 × 6 = ?".
const EXPRESSION = /(\d+(?:\s*[-+×÷=]\s*(?:\d+|\?))+)/;

/**
 * Hebrew text with an arithmetic expression inside it ("כמה זה 9 - 3?"). Left alone, the
 * bidi algorithm lays the expression out right-to-left within the RTL sentence and the
 * child reads "3 - 9". This keeps the Hebrew as it is and the expression left-to-right.
 */
export function MathText({ text }: { text: string }) {
  return (
    <>
      {text.split(EXPRESSION).map((part, i) => (
        <Fragment key={i}>{i % 2 === 1 ? <Equation>{part}</Equation> : part}</Fragment>
      ))}
    </>
  );
}
