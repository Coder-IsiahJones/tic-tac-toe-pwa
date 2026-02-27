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
    class="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8 flex flex-col items-center justify-center gap-10 relative overflow-hidden"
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

    <h1
      class="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-amber-200 via-amber-100 to-cyan-200 drop-shadow-[0_0_24px_rgba(251,191,36,0.2)] relative z-10"
    >
      Tic Tac Toe
    </h1>
    <GameStatus :status="status" :current-player="currentPlayer" @restart="onRestart" />
    <GameBoard
      ref="boardRef"
      :board="board"
      :disabled="status !== 'playing'"
      :winning-line="winningLine"
      :is-draw="status === 'draw'"
      @cell-click="onCellClick"
    />
  </div>
</template>

<style scoped></style>
