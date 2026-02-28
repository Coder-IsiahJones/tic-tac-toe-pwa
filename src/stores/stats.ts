import { defineStore } from 'pinia';
import { computed, reactive, watch } from 'vue';

const STORAGE_KEY = 'tic-tac-toe-stats';

export type GameMode = 'two-player' | 'vs-computer';

export interface ModeStats {
  winsX: number;
  winsO: number;
  draws: number;
}

export interface StatsState {
  'two-player': ModeStats;
  'vs-computer': ModeStats;
}

const INITIAL_STATS: ModeStats = {
  winsX: 0,
  winsO: 0,
  draws: 0,
};

const INITIAL_STATE: StatsState = {
  'two-player': { ...INITIAL_STATS },
  'vs-computer': { ...INITIAL_STATS },
};

function loadStats(): StatsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StatsState>;
      return {
        'two-player': {
          winsX: parsed['two-player']?.winsX ?? 0,
          winsO: parsed['two-player']?.winsO ?? 0,
          draws: parsed['two-player']?.draws ?? 0,
        },
        'vs-computer': {
          winsX: parsed['vs-computer']?.winsX ?? 0,
          winsO: parsed['vs-computer']?.winsO ?? 0,
          draws: parsed['vs-computer']?.draws ?? 0,
        },
      };
    }
  } catch {
    // ignore invalid or missing storage
  }
  return structuredClone(INITIAL_STATE);
}

function saveStats(state: StatsState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota or disabled storage
  }
}

export const useStatsStore = defineStore('stats', () => {
  const stored = loadStats();
  const stats = reactive<StatsState>({
    'two-player': { ...stored['two-player'] },
    'vs-computer': { ...stored['vs-computer'] },
  });

  function recordResult(mode: GameMode, result: 'X' | 'O' | 'draw'): void {
    if (result === 'X') {
      stats[mode].winsX++;
    } else if (result === 'O') {
      stats[mode].winsO++;
    } else {
      stats[mode].draws++;
    }
  }

  function totalGames(mode: GameMode): number {
    return stats[mode].winsX + stats[mode].winsO + stats[mode].draws;
  }

  function resetStats(): void {
    stats['two-player'] = { ...INITIAL_STATS };
    stats['vs-computer'] = { ...INITIAL_STATS };
  }

  const totalGamesTwoPlayer = computed(() => {
    return totalGames('two-player');
  });

  const totalGamesVsComputer = computed(() => {
    return totalGames('vs-computer');
  });

  watch(
    () => {
      return {
        'two-player': { ...stats['two-player'] },
        'vs-computer': { ...stats['vs-computer'] },
      };
    },
    (state) => {
      return saveStats(state as StatsState);
    },
    { deep: true },
  );

  return {
    stats,
    recordResult,
    totalGames,
    resetStats,
    totalGamesTwoPlayer,
    totalGamesVsComputer,
  };
});
