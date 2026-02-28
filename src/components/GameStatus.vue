<script setup lang="ts">
import type { GameStatus, Player } from '../composables/useTicTacToe';
import type { GameMode } from './GameModeMenu.vue';

withDefaults(
  defineProps<{
    status: GameStatus;
    currentPlayer: Player;
    gameMode: GameMode;
    showButton?: boolean;
  }>(),
  { showButton: true },
);

const emit = defineEmits<{
  restart: [];
}>();
</script>

<template>
  <div class="relative z-10 flex flex-col items-center gap-5" role="status" aria-live="polite">
    <p
      class="min-h-8 text-lg sm:text-xl font-semibold tracking-wide px-5 py-2.5 rounded-full bg-slate-800/60 backdrop-blur-sm border border-slate-600/40 text-slate-200 shadow-inner"
      :class="[
        {
          'text-amber-300/95 border-amber-400/30': status === 'X',
          'text-cyan-300/95 border-cyan-400/30': status === 'O',
          'text-slate-400 border-slate-500/30': status === 'draw',
        },
        status !== 'playing' && 'result-reveal',
      ]"
    >
      <template v-if="status === 'playing'">
        <template v-if="gameMode === 'vs-computer'">
          <span :class="currentPlayer === 'X' ? 'text-amber-400' : 'text-cyan-400'">
            {{ currentPlayer === 'X' ? 'Your' : "Computer's" }}
          </span>
          turn
        </template>
        <template v-else>
          <span :class="currentPlayer === 'X' ? 'text-amber-400' : 'text-cyan-400'"
            >Player {{ currentPlayer }}</span
          >'s turn
        </template>
      </template>
      <template v-else-if="status === 'X'"> X wins! </template>
      <template v-else-if="status === 'O'"> O wins! </template>
      <template v-else> Draw! </template>
    </p>
    <button
      v-if="showButton"
      type="button"
      class="px-6 py-3 rounded-xl font-semibold text-slate-100 bg-linear-to-r from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 border border-slate-500/50 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
      @click="emit('restart')"
    >
      {{ status === 'playing' ? 'New game' : 'Play again' }}
    </button>
  </div>
</template>
