import { describe, expect, it } from 'vitest';
import { buildDeck } from '@/app/games/taki/takiDeck';
import { resolveComputerTurn, resolvePlayCard } from '@/app/games/taki/takiLogic';
import { INITIAL_STATE } from '@/app/games/taki/takiTypes';
import type { CardColor, CardValue, TakiCard, TakiGameState } from '@/app/games/taki/takiTypes';

const ALL = buildDeck();

function card(color: CardColor, value: CardValue, nth = 0): TakiCard {
  const found = ALL.filter((c) => c.color === color && c.value === value)[nth];
  if (!found) throw new Error(`no ${color} ${value}`);
  return found;
}

function makeState(over: Partial<TakiGameState>): TakiGameState {
  return { ...INITIAL_STATE, phase: 'playing', deck: [card('blue', 2)], ...over };
}

describe('computer plays stop', () => {
  const stop = card('red', 'stop');
  const state = makeState({
    currentTurn: 'computer',
    topCard: card('red', 1),
    computerHand: [stop, card('blue', 5)],
    playerHand: [card('green', 3), card('green', 4)],
    turnId: 4,
  });

  it('skips the player: the computer keeps the turn and the turn id advances', () => {
    const next = resolveComputerTurn(state);
    expect(next.topCard.id).toBe(stop.id);
    expect(next.currentTurn).toBe('computer');
    expect(next.turnId).toBe(5);
  });

  it('tells the player they were skipped, without asking them to choose anything', () => {
    const next = resolveComputerTurn(state);
    expect(next.message).toContain('מדולג');
    expect(next.message).not.toContain('בחר');
  });
});

describe('computer messages never tell the player to choose', () => {
  it('king', () => {
    const king = card('wild', 'king');
    const next = resolveComputerTurn(makeState({
      currentTurn: 'computer', topCard: card('red', 1),
      computerHand: [king, card('blue', 5), card('blue', 6)], playerHand: [card('green', 3)],
    }));
    expect(next.message).not.toContain('בחר');
    expect(next.currentTurn).toBe('computer');
  });
});

describe('computer superTaki', () => {
  it('leaves the last card of the run on top, like a plain taki', () => {
    const superTaki = card('wild', 'superTaki');
    const blue5 = card('blue', 5);
    const blue6 = card('blue', 6);
    const next = resolveComputerTurn(makeState({
      currentTurn: 'computer', topCard: card('red', 1),
      computerHand: [superTaki, blue5, blue6, card('green', 9)],
      playerHand: [card('green', 3)],
    }));
    expect(next.topCard.color).toBe('blue');
    expect(next.topCard.id).not.toBe(superTaki.id);
    expect(next.computerHand).toHaveLength(1);
    expect(next.currentTurn).toBe('player');
  });

  it('announces the colour when no card follows', () => {
    const superTaki = card('wild', 'superTaki');
    const next = resolveComputerTurn(makeState({
      currentTurn: 'computer', topCard: card('red', 1),
      computerHand: [superTaki, card('wild', 'king')],
      playerHand: [card('green', 3)],
    }));
    expect(next.topCard.id).toBe(superTaki.id);
    expect(next.effectiveColor).not.toBeNull();
  });
});

describe('player stop or plus inside an open taki', () => {
  const takiRed = card('red', 'taki');
  function inSequence(extraHand: TakiCard[]): TakiGameState {
    return makeState({
      playerHand: [card('blue', 4), ...extraHand],
      computerHand: [card('green', 1), card('green', 2)],
      topCard: takiRed,
      inTakiSequence: true,
      takiColor: 'red',
      currentTurn: 'player',
    });
  }

  it('ends the taki explicitly and says so', () => {
    const stop = card('red', 'stop');
    const next = resolvePlayCard(inSequence([stop]), stop);
    expect(next.inTakiSequence).toBe(false);
    expect(next.takiColor).toBeNull();
    expect(next.message).toContain('הטאקי נסגר');
  });

  it('plus inside a taki passes the turn to the computer and says the taki closed', () => {
    const plus = card('red', 'plus');
    const next = resolvePlayCard(inSequence([plus]), plus);
    expect(next.inTakiSequence).toBe(false);
    expect(next.currentTurn).toBe('computer');
    expect(next.message).toContain('הטאקי נסגר');
  });

  it('a plain number keeps the taki open', () => {
    const two = card('red', 2);
    const next = resolvePlayCard(inSequence([two]), two);
    expect(next.inTakiSequence).toBe(true);
    expect(next.currentTurn).toBe('player');
  });
});

describe('Hebrew messages', () => {
  it('have no doubled spaces', () => {
    const msgs = [
      resolvePlayCard(makeState({ playerHand: [card('red', 'plus'), card('red', 2)], topCard: card('red', 1) }), card('red', 'plus')).message,
      resolvePlayCard(makeState({ playerHand: [card('wild', 'king'), card('red', 2)], topCard: card('red', 1) }), card('wild', 'king')).message,
    ];
    for (const m of msgs) expect(m).not.toMatch(/ {2}|^ | $/);
  });
});
