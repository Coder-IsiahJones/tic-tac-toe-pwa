import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useStatsStore } from '../stats';

describe('useStatsStore', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
      length: 0,
      key: vi.fn(),
    });
    setActivePinia(createPinia());
  });

  it('starts with zero stats for both modes', () => {
    const store = useStatsStore();
    expect(store.stats['two-player']).toEqual({
      winsX: 0,
      winsO: 0,
      draws: 0,
    });
    expect(store.stats['vs-computer']).toEqual({
      winsX: 0,
      winsO: 0,
      draws: 0,
    });
  });

  it('recordResult increments winsX for X win in two-player', () => {
    const store = useStatsStore();
    store.recordResult('two-player', 'X');
    expect(store.stats['two-player'].winsX).toBe(1);
    expect(store.stats['two-player'].winsO).toBe(0);
    expect(store.stats['two-player'].draws).toBe(0);
  });

  it('recordResult increments winsO for O win in vs-computer', () => {
    const store = useStatsStore();
    store.recordResult('vs-computer', 'O');
    expect(store.stats['vs-computer'].winsO).toBe(1);
    expect(store.stats['vs-computer'].winsX).toBe(0);
    expect(store.stats['vs-computer'].draws).toBe(0);
  });

  it('recordResult increments draws for draw', () => {
    const store = useStatsStore();
    store.recordResult('two-player', 'draw');
    expect(store.stats['two-player'].draws).toBe(1);
    expect(store.stats['two-player'].winsX).toBe(0);
    expect(store.stats['two-player'].winsO).toBe(0);
  });

  it('recordResult updates only the specified mode', () => {
    const store = useStatsStore();
    store.recordResult('two-player', 'X');
    store.recordResult('vs-computer', 'O');
    expect(store.stats['two-player'].winsX).toBe(1);
    expect(store.stats['two-player'].winsO).toBe(0);
    expect(store.stats['vs-computer'].winsO).toBe(1);
    expect(store.stats['vs-computer'].winsX).toBe(0);
  });

  it('totalGames returns winsX + winsO + draws for the mode', () => {
    const store = useStatsStore();
    store.recordResult('two-player', 'X');
    store.recordResult('two-player', 'O');
    store.recordResult('two-player', 'draw');
    expect(store.totalGames('two-player')).toBe(3);
  });

  it('resetStats clears all stats for both modes', () => {
    const store = useStatsStore();
    store.recordResult('two-player', 'X');
    store.recordResult('vs-computer', 'O');
    store.recordResult('vs-computer', 'draw');
    store.resetStats();
    expect(store.stats['two-player']).toEqual({
      winsX: 0,
      winsO: 0,
      draws: 0,
    });
    expect(store.stats['vs-computer']).toEqual({
      winsX: 0,
      winsO: 0,
      draws: 0,
    });
  });
});
