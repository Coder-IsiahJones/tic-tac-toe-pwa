<script setup lang="ts">
import { ref } from 'vue'
import GameBoard from './components/GameBoard.vue'
import GameStatus from './components/GameStatus.vue'
import { useTicTacToe } from './composables/useTicTacToe'

const { board, currentPlayer, status, winningLine, play, reset } = useTicTacToe()
const boardRef = ref<InstanceType<typeof GameBoard> | null>(null)

function onCellClick(index: number): void {
  play(index)
}

function onRestart(): void {
  reset()
  boardRef.value?.focusFirstCell()
}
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
      <span
        class="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-amber-200/90 bg-amber-500/10 border border-amber-400/20"
      >
        X & O
      </span>
    </header>

    <!-- Main game area -->
    <main
      class="relative z-10 flex-1 flex flex-col items-center justify-center gap-8 p-6 sm:p-8"
      role="main"
    >
      <GameStatus :status="status" :current-player="currentPlayer" @restart="onRestart" />
      <GameBoard
        ref="boardRef"
        :board="board"
        :disabled="status !== 'playing'"
        :winning-line="winningLine"
        :is-draw="status === 'draw'"
        @cell-click="onCellClick"
      />
    </main>

    <!-- Footer -->
    <footer
      class="relative z-10 py-4 px-4 border-t border-white/5 text-center text-slate-500 text-sm"
      role="contentinfo"
    >
      <p>
        Classic two-player game · X goes first · Built with Vue
      </p>
      <p class="mt-1 text-slate-600">
        © {{ new Date().getFullYear() }}
      </p>
    </footer>
  </div>
</template>

<style scoped></style>
