import { beforeEach, describe, expect, it } from 'vitest';
import { useSpeedBurstStore } from '@/lib/stores/speedBurstStore';

beforeEach(() => {
  useSpeedBurstStore.setState({ enabled: false, runId: 0 });
});

describe('speedBurstStore', () => {
  it('toggle switches speed mode on and off', () => {
    useSpeedBurstStore.getState().toggle();
    expect(useSpeedBurstStore.getState().enabled).toBe(true);
    useSpeedBurstStore.getState().toggle();
    expect(useSpeedBurstStore.getState().enabled).toBe(false);
  });

  it('restart starts a new round and stays in speed mode', () => {
    useSpeedBurstStore.getState().toggle();
    useSpeedBurstStore.getState().restart();
    expect(useSpeedBurstStore.getState()).toMatchObject({ enabled: true, runId: 1 });
    useSpeedBurstStore.getState().restart();
    expect(useSpeedBurstStore.getState()).toMatchObject({ enabled: true, runId: 2 });
  });

  it('reset leaves speed mode', () => {
    useSpeedBurstStore.getState().toggle();
    useSpeedBurstStore.getState().reset();
    expect(useSpeedBurstStore.getState().enabled).toBe(false);
  });
});
