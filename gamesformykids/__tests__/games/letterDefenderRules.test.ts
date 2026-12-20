import { describe, it, expect, beforeEach } from 'vitest';
import {
  PATH, POINTS, START_LIVES, TARGET_COPIES, WAVE_DATA, buildWaveWords,
} from '@/app/games/letter-defender/letterDefenderConfig';
import { useLetterDefenderStore } from '@/app/games/letter-defender/letterDefenderStore';

const store = () => useLetterDefenderStore.getState();
const target = WAVE_DATA[0]!.targetWord;
const impostor = WAVE_DATA[0]!.enemyWords[0]!;

/** Start a game whose spawn queue holds exactly the given words. */
function startWith(words: string[]) {
  store().startGame();
  useLetterDefenderStore.setState({ enemiesToSpawn: words });
  for (let i = 0; i < words.length; i++) store().spawnNext();
}
const walkHome = () => { for (let i = 0; i < PATH.length; i++) store().tick(); };

describe('letter-defender rules', () => {
  beforeEach(() => store().startGame());

  it('mixes copies of the real word into every wave', () => {
    WAVE_DATA.forEach((w, i) => {
      const words = buildWaveWords(i);
      expect(words.filter((x) => x === w.targetWord)).toHaveLength(TARGET_COPIES);
      expect(words).toHaveLength(w.enemyWords.length + TARGET_COPIES);
    });
  });

  it('stopping a look-alike word scores', () => {
    startWith([impostor]);
    store().tapEnemy(store().enemies[0]!.id);
    expect(store().score).toBe(POINTS.zap);
    expect(store().lives).toBe(START_LIVES);
    expect(store().feedback?.ok).toBe(true);
  });

  it('stopping the real word costs a life and scores nothing', () => {
    startWith([target]);
    store().tapEnemy(store().enemies[0]!.id);
    expect(store().score).toBe(0);
    expect(store().lives).toBe(START_LIVES - 1);
    expect(store().feedback?.ok).toBe(false);
  });

  it('a word can only be tapped once', () => {
    startWith([impostor]);
    const id = store().enemies[0]!.id;
    store().tapEnemy(id);
    store().tapEnemy(id);
    expect(store().score).toBe(POINTS.zap);
  });

  it('the real word reaching the castle scores', () => {
    startWith([target]);
    walkHome();
    expect(store().score).toBe(POINTS.home);
    expect(store().lives).toBe(START_LIVES);
    expect(store().enemies[0]?.outcome).toBe('home');
  });

  it('a look-alike reaching the castle costs a life', () => {
    startWith([impostor]);
    walkHome();
    expect(store().lives).toBe(START_LIVES - 1);
    expect(store().enemies[0]?.outcome).toBe('escaped');
  });

  it('ends the game when the last life is lost', () => {
    startWith([target]);
    useLetterDefenderStore.setState({ lives: 1 });
    store().tapEnemy(store().enemies[0]!.id);
    expect(store().phase).toBe('gameOver');
    expect(store().lives).toBe(0);
  });
});
