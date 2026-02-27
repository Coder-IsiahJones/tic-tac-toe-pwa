<script setup lang="ts">
import { ref, watch } from 'vue'
import GameBoard from './components/GameBoard.vue'
import GameModeMenu from './components/GameModeMenu.vue'
import Scoreboard from './components/Scoreboard.vue'
import GameStatus from './components/GameStatus.vue'
import { getComputerMove } from './composables/useTicTacToeAI'
import { useTicTacToe } from './composables/useTicTacToe'
import type { GameMode } from './components/GameModeMenu.vue'

type Mode = 'menu' | GameMode

const mode = ref<Mode>('menu')
const { board, currentPlayer, status, winningLine, winsX, winsO, play, reset, resetScores } =
  useTicTacToe()
const boardRef = ref<InstanceType<typeof GameBoard> | null>(null)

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

function goToMenu(): void {
  mode.value = 'menu'
}

// In vs-computer mode, play computer move after human (X) moves when it's O's turn
watch(
  [() => board.value, () => status.value, () => currentPlayer.value],
  () => {
    if (mode.value !== 'vs-computer' || status.value !== 'playing' || currentPlayer.value !== 'O') {
      return
    }
    const computerIndex = getComputerMove([...board.value])
    if (computerIndex >= 0) {
      setTimeout(() => play(computerIndex), 300)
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
      class="relative z-10 flex items-center justify-between py-5 px-6 sm:px-10 border-b border-amber-500/20 bg-linear-to-r from-amber-950/30 via-slate-900/50 to-cyan-950/30 backdrop-blur-sm shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)]"
      role="banner"
    >
      <div class="flex items-center gap-3">
        <span
          class="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-amber-500/20 to-cyan-500/20 border border-amber-400/20 text-amber-200 font-bold text-lg shadow-inner"
          aria-hidden="true"
        >
          X
        </span>
        <h1
          class="text-2xl sm:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-amber-200 via-amber-100 to-cyan-200 drop-shadow-[0_0_20px_rgba(251,191,36,0.15)]"
        >
          Tic Tac Toe
        </h1>
      </div>
      <div class="flex items-center gap-3">
        <button
          v-if="mode !== 'menu'"
          type="button"
          class="rounded-full px-4 py-2 text-xs font-semibold text-slate-300 hover:text-slate-100 bg-slate-700/60 hover:bg-slate-600/60 border border-slate-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          @click="goToMenu"
        >
          Back to menu
        </button>
        <Scoreboard
          v-if="mode !== 'menu'"
          :wins-x="winsX"
          :wins-o="winsO"
          :game-mode="mode"
          @reset-scores="resetScores"
        />
        <span
          v-else
          class="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-amber-200/90 bg-amber-500/10 border border-amber-400/20"
        >
          X & O
        </span>
      </div>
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
          @restart="onRestart"
        />
        <GameBoard
          ref="boardRef"
          :board="board"
          :disabled="status !== 'playing' || (mode === 'vs-computer' && currentPlayer === 'O')"
          :winning-line="winningLine"
          :is-draw="status === 'draw'"
          @cell-click="onCellClick"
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
