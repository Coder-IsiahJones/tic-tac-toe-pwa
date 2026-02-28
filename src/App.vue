<script setup lang="ts">
import ToggleSwitch from 'primevue/toggleswitch';
import { storeToRefs } from 'pinia';
import { ref, watch, computed, onMounted, onUnmounted } from 'vue';
import GameBoard from './components/GameBoard.vue';
import GameModeMenu from './components/GameModeMenu.vue';
import GameOverModal from './components/GameOverModal.vue';
import GameScoreboard from './components/GameScoreboard.vue';
import GameStatus from './components/GameStatus.vue';
import { RotateCcw, Settings, X } from 'lucide-vue-next';
import { getComputerMove } from './composables/useTicTacToeAI';
import { useSoundEffects } from './composables/useSoundEffects';
import { useTicTacToe } from './composables/useTicTacToe';
import { usePreferencesStore } from './stores/preferences';
import { useStatsStore } from './stores/stats';
import type { GameMode } from './components/GameModeMenu.vue';

const preferences = usePreferencesStore();
const statsStore = useStatsStore();
const { reduceMotion, aiDifficulty, soundEnabled } = storeToRefs(preferences);
const { playMove, playWin, playDraw } = useSoundEffects(soundEnabled);

type Mode = 'menu' | GameMode;

const mode = ref<Mode>('menu');
const { board, currentPlayer, status, winningLine, historyLength, play, undo, reset } =
  useTicTacToe();

const currentModeStats = computed(() => {
  return mode.value !== 'menu' ? statsStore.stats[mode.value] : null;
});
const boardRef = ref<InstanceType<typeof GameBoard> | null>(null);

const canUndo = computed(() => {
  if (mode.value === 'two-player') {
    return historyLength.value > 1;
  }

  if (mode.value === 'vs-computer') {
    return historyLength.value > 2;
  }
  return false;
});

function onSelectMode(selected: GameMode): void {
  mode.value = selected;
  reset();
}

function onCellClick(index: number): void {
  if (play(index)) {
    playMove();
  }
}

function onRestart(): void {
  reset();
  boardRef.value?.focusFirstCell();
}

function onUndo(): void {
  if (mode.value === 'vs-computer') {
    undo();
    undo();
  } else {
    undo();
  }
}

function goToMenu(): void {
  mode.value = 'menu';
}

const showControlsModal = ref(false);

function openSettings(): void {
  showControlsModal.value = true;
}

function closeControlsModal(): void {
  showControlsModal.value = false;
}

function onControlsModalKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape' && showControlsModal.value) {
    closeControlsModal();
  }
}

onMounted(() => {
  document.addEventListener('keydown', onControlsModalKeydown);
});
onUnmounted(() => {
  document.removeEventListener('keydown', onControlsModalKeydown);
});

// Record game outcome to stats store when a game ends; play win/draw sounds
watch(
  () => {
    return status.value;
  },
  (newStatus, oldStatus) => {
    if (oldStatus === 'playing' && newStatus !== 'playing' && mode.value !== 'menu') {
      statsStore.recordResult(mode.value, newStatus);
      if (newStatus === 'draw') {
        playDraw();
      } else {
        playWin();
      }
    }
  },
);

// Sync reduce motion preference to document for CSS
watch(
  reduceMotion,
  (value) => {
    if (value) {
      document.documentElement.setAttribute('data-reduce-motion', 'true');
    } else {
      document.documentElement.removeAttribute('data-reduce-motion');
    }
  },
  { immediate: true },
);

// In vs-computer mode, play computer move after human (X) moves when it's O's turn
watch(
  [
    () => {
      return board.value;
    },
    () => {
      return status.value;
    },
    () => {
      return currentPlayer.value;
    },
  ],
  () => {
    if (mode.value !== 'vs-computer' || status.value !== 'playing' || currentPlayer.value !== 'O') {
      return;
    }
    const computerIndex = getComputerMove([...board.value], aiDifficulty.value);
    if (computerIndex >= 0) {
      setTimeout(() => {
        if (play(computerIndex)) {
          playMove();
        }
      }, 300);
    }
  },
  { flush: 'post' },
);
</script>

<template>
  <div
    class="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 flex flex-col relative overflow-hidden"
  >
    <!-- ambient background -->
    <div
      class="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_20%,rgb(99_102_241_/0.12),transparent)] pointer-events-none"
      aria-hidden="true"
    />
    <div
      class="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_80%_80%,rgb(251_191_36_/0.06),transparent)] pointer-events-none"
      aria-hidden="true"
    />
    <div
      class="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_20%_80%,rgb(34_211_238_/0.06),transparent)] pointer-events-none"
      aria-hidden="true"
    />

    <!-- Header -->
    <header
      v-if="mode !== 'menu'"
      class="relative z-10 flex items-center justify-between py-5 px-6 sm:px-10 border-b border-amber-500/20 bg-linear-to-r from-amber-950/30 via-slate-900/50 to-cyan-950/30 backdrop-blur-sm shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)]"
      role="banner"
    >
      <button
        type="button"
        class="rounded-full px-4 py-2 text-xs font-semibold text-slate-300 hover:text-slate-100 bg-slate-700/60 hover:bg-slate-600/60 border border-slate-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        @click="goToMenu"
      >
        Back to menu
      </button>
      <GameScoreboard
        v-if="currentModeStats"
        :wins-x="currentModeStats.winsX"
        :wins-o="currentModeStats.winsO"
        :game-mode="mode"
      />
    </header>

    <!-- Main: menu or game -->
    <main
      class="relative z-10 flex-1 flex flex-col items-center justify-center gap-8 p-6 sm:p-8"
      role="main"
    >
      <GameModeMenu v-if="mode === 'menu'" @select-mode="onSelectMode" />
      <template v-else>
        <GameStatus
          :status="status"
          :current-player="currentPlayer"
          :game-mode="mode"
          :show-button="false"
        />
        <GameBoard
          ref="boardRef"
          :board="board"
          :disabled="status !== 'playing' || (mode === 'vs-computer' && currentPlayer === 'O')"
          :winning-line="winningLine"
          :is-draw="status === 'draw'"
          @cell-click="onCellClick"
        />
        <div class="flex flex-wrap items-center justify-center gap-3 min-h-[52px]">
          <button
            v-show="status === 'playing' && canUndo"
            type="button"
            class="p-3 rounded-xl text-slate-200 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-500/50 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            aria-label="Undo last move"
            @click="onUndo"
          >
            <RotateCcw :size="24" aria-hidden="true" />
          </button>
        </div>
        <GameOverModal
          v-if="status !== 'playing'"
          :status="status"
          :game-mode="mode"
          @play-again="onRestart"
        />
      </template>
    </main>

    <!-- Footer -->
    <footer
      class="relative z-10 py-4 px-4 border-t border-white/5 text-center text-slate-500 text-sm"
      role="contentinfo"
    >
      <p>
        {{ mode === 'menu' ? 'Choose a mode to start' : 'X goes first' }}
        · Built with Vue
      </p>
      <p class="mt-1 text-slate-600">© {{ new Date().getFullYear() }}</p>
    </footer>

    <!-- Settings (bottom right) -->
    <button
      type="button"
      class="fixed bottom-5 right-5 z-20 p-2.5 rounded-xl text-slate-400 hover:text-slate-200 bg-slate-700/60 hover:bg-slate-600/60 border border-slate-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
      aria-label="Settings"
      @click="openSettings"
    >
      <Settings :size="22" aria-hidden="true" />
    </button>

    <!-- Controls modal -->
    <Teleport to="body">
      <div
        v-if="showControlsModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="controls-modal-title"
      >
        <div
          class="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          aria-hidden="true"
          @click="closeControlsModal"
        />
        <div
          class="relative z-10 w-full max-w-sm rounded-2xl bg-slate-800/95 backdrop-blur-md border border-slate-600/50 shadow-2xl shadow-black/50 p-8"
          @click.stop
        >
          <div class="flex items-center justify-between mb-6">
            <h2 id="controls-modal-title" class="text-xl font-bold text-slate-200">Controls</h2>
            <button
              type="button"
              class="flex items-center justify-center min-w-[48px] min-h-[48px] -m-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 active:bg-slate-700 transition-colors touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800"
              aria-label="Close"
              @click="closeControlsModal"
            >
              <X :size="24" aria-hidden="true" />
            </button>
          </div>
          <div class="flex flex-col gap-4">
            <div
              class="flex flex-col gap-3 rounded-xl bg-slate-700/40 px-4 py-3 border border-slate-600/40"
              role="group"
              aria-labelledby="stats-label"
            >
              <h3 id="stats-label" class="text-sm font-medium text-slate-200">Stats</h3>
              <div class="grid grid-cols-2 gap-3" role="list" aria-label="Game statistics by mode">
                <div
                  class="flex flex-col items-center rounded-lg bg-slate-800/80 py-4 px-3 border border-slate-600/40"
                  role="listitem"
                  aria-label="Two player: {{ statsStore.totalGames('two-player') }} games"
                >
                  <span
                    class="text-[10px] font-medium uppercase tracking-wider text-slate-500 mb-3"
                  >
                    Two player
                  </span>
                  <span class="text-2xl font-bold tabular-nums text-slate-200 mb-1">
                    {{ statsStore.totalGames('two-player') }}
                  </span>
                  <span class="text-[10px] text-slate-500">games</span>
                  <div
                    class="flex gap-3 mt-3 pt-3 border-t border-slate-600/40 w-full justify-center"
                  >
                    <div class="flex flex-col items-center">
                      <span class="text-[10px] text-amber-400/80">X</span>
                      <span class="tabular-nums font-semibold text-amber-300">{{
                        statsStore.stats['two-player'].winsX
                      }}</span>
                    </div>
                    <div class="flex flex-col items-center">
                      <span class="text-[10px] text-cyan-400/80">O</span>
                      <span class="tabular-nums font-semibold text-cyan-300">{{
                        statsStore.stats['two-player'].winsO
                      }}</span>
                    </div>
                  </div>
                  <span class="text-[10px] text-slate-500 mt-1"
                    >{{ statsStore.stats['two-player'].draws }} draws</span
                  >
                </div>
                <div
                  class="flex flex-col items-center rounded-lg bg-slate-800/80 py-4 px-3 border border-slate-600/40"
                  role="listitem"
                  aria-label="vs. Computer: {{ statsStore.totalGames('vs-computer') }} games"
                >
                  <span
                    class="text-[10px] font-medium uppercase tracking-wider text-slate-500 mb-3"
                  >
                    vs. Computer
                  </span>
                  <span class="text-2xl font-bold tabular-nums text-slate-200 mb-1">
                    {{ statsStore.totalGames('vs-computer') }}
                  </span>
                  <span class="text-[10px] text-slate-500">games</span>
                  <div
                    class="flex gap-3 mt-3 pt-3 border-t border-slate-600/40 w-full justify-center"
                  >
                    <div class="flex flex-col items-center">
                      <span class="text-[10px] text-amber-400/80">You</span>
                      <span class="tabular-nums font-semibold text-amber-300">{{
                        statsStore.stats['vs-computer'].winsX
                      }}</span>
                    </div>
                    <div class="flex flex-col items-center">
                      <span class="text-[10px] text-cyan-400/80">Computer</span>
                      <span class="tabular-nums font-semibold text-cyan-300">{{
                        statsStore.stats['vs-computer'].winsO
                      }}</span>
                    </div>
                  </div>
                  <span class="text-[10px] text-slate-500 mt-1"
                    >{{ statsStore.stats['vs-computer'].draws }} draws</span
                  >
                </div>
              </div>
              <button
                type="button"
                class="w-full px-4 py-2 text-sm font-medium text-slate-300 hover:text-slate-100 bg-slate-600/60 hover:bg-slate-600 border border-slate-500/40 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800"
                aria-label="Reset all game statistics"
                @click="statsStore.resetStats()"
              >
                Reset stats
              </button>
            </div>
            <div
              class="flex items-center justify-between gap-4 rounded-xl bg-slate-700/40 px-4 py-3 border border-slate-600/40"
              role="group"
              aria-labelledby="reduce-motion-label"
            >
              <label
                id="reduce-motion-label"
                for="reduce-motion-switch"
                class="text-sm font-medium text-slate-200"
              >
                Reduce motion
              </label>
              <ToggleSwitch
                id="reduce-motion-switch"
                v-model="reduceMotion"
                aria-label="Reduce motion"
                input-id="reduce-motion-switch"
              />
            </div>
            <div
              class="flex items-center justify-between gap-4 rounded-xl bg-slate-700/40 px-4 py-3 border border-slate-600/40"
              role="group"
              aria-labelledby="sound-effects-label"
            >
              <label
                id="sound-effects-label"
                for="sound-effects-switch"
                class="text-sm font-medium text-slate-200"
              >
                Sound effects
              </label>
              <ToggleSwitch
                id="sound-effects-switch"
                v-model="soundEnabled"
                aria-label="Sound effects"
                input-id="sound-effects-switch"
              />
            </div>
            <div
              class="flex flex-col gap-3 rounded-xl bg-slate-700/40 px-4 py-3 border border-slate-600/40"
              role="group"
              aria-labelledby="computer-difficulty-label"
            >
              <label
                id="computer-difficulty-label"
                for="computer-difficulty-select"
                class="text-sm font-medium text-slate-200"
              >
                Computer difficulty
              </label>
              <select
                id="computer-difficulty-select"
                v-model="aiDifficulty"
                class="w-full rounded-lg bg-slate-800 border border-slate-600/40 px-3 py-2 text-sm text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800"
                aria-label="Computer difficulty for single player"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <div v-if="mode !== 'menu'" class="flex flex-col gap-3">
              <button
                type="button"
                class="w-full px-6 py-3 rounded-xl font-semibold text-slate-100 bg-linear-to-r from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 border border-slate-500/50 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                @click="
                  onRestart();
                  closeControlsModal();
                "
              >
                {{ status === 'playing' ? 'New game' : 'Play again' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped></style>
