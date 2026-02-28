<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import GameBoard from './components/GameBoard.vue'
import GameModeMenu from './components/GameModeMenu.vue'
import GameOverModal from './components/GameOverModal.vue'
import GameScoreboard from './components/GameScoreboard.vue'
import GameStatus from './components/GameStatus.vue'
import { RotateCcw } from 'lucide-vue-next'
import { getComputerMove } from './composables/useTicTacToeAI'
import { useTicTacToe } from './composables/useTicTacToe'
import type { GameMode } from './components/GameModeMenu.vue'

type Mode = 'menu' | GameMode

const mode = ref<Mode>('menu')
const {
  board,
  currentPlayer,
  status,
  winningLine,
  winsX,
  winsO,
  historyLength,
  play,
  undo,
  reset,
} = useTicTacToe()
const boardRef = ref<InstanceType<typeof GameBoard> | null>(null)

const canUndo = computed(() => {
  if (mode.value === 'two-player') return historyLength.value > 1
  if (mode.value === 'vs-computer') return historyLength.value > 2
  return false
})

function onSelectMode(selected: GameMode): void {
  mode.value = selected
  reset()
}

function onCellClick(index: number): void {
  play(index)
}

function onRestart(): void {
  reset()
  boardRef.value?.focusFirstCell()
}

function onUndo(): void {
  if (mode.value === 'vs-computer') {
    undo()
    undo()
  } else {
    undo()
  }
}

function goToMenu(): void {
  mode.value = 'menu'
}

// In vs-computer mode, play computer move after human (X) moves when it's O's turn
watch(
  [
    () => {
      return board.value
    },
    () => {
      return status.value
    },
    () => {
      return currentPlayer.value
    },
  ],
  () => {
    if (mode.value !== 'vs-computer' || status.value !== 'playing' || currentPlayer.value !== 'O') {
      return
    }
    const computerIndex = getComputerMove([...board.value])
    if (computerIndex >= 0) {
      setTimeout(() => {
        return play(computerIndex)
      }, 300)
    }
  },
  { flush: 'post' },
)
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
      <GameScoreboard :wins-x="winsX" :wins-o="winsO" :game-mode="mode" />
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
        <div class="flex flex-wrap items-center justify-center gap-3">
          <button
            v-if="status === 'playing' && canUndo"
            type="button"
            class="p-3 rounded-xl text-slate-200 bg-slate-700/80 hover:bg-slate-600/80 border border-slate-500/50 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            aria-label="Undo"
            @click="onUndo"
          >
            <RotateCcw :size="24" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="px-6 py-3 rounded-xl font-semibold text-slate-100 bg-linear-to-r from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 border border-slate-500/50 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            @click="onRestart"
          >
            {{ status === 'playing' ? 'New game' : 'Play again' }}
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
  </div>
</template>

<style scoped></style>
