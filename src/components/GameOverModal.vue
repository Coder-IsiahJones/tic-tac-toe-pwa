<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import type { GameStatus } from '../composables/useTicTacToe';
import type { GameMode } from './GameModeMenu.vue';

defineProps<{
  status: GameStatus;
  gameMode: GameMode;
}>();

const emit = defineEmits<{
  playAgain: [];
}>();

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    emit('playAgain');
  }
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown);
});

onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-over-title"
      aria-describedby="game-over-description"
    >
      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        aria-hidden="true"
        @click="emit('playAgain')"
      />

      <!-- Modal content -->
      <div
        class="relative z-10 w-full max-w-sm rounded-2xl bg-slate-800/95 backdrop-blur-md border border-slate-600/50 shadow-2xl shadow-black/50 p-8 text-center result-reveal"
        @click.stop
      >
        <h2
          id="game-over-title"
          class="text-2xl sm:text-3xl font-bold mb-2"
          :class="{
            'text-amber-300': status === 'X',
            'text-cyan-300': status === 'O',
            'text-slate-400': status === 'draw',
          }"
        >
          <template v-if="status === 'X'">
            {{ gameMode === 'vs-computer' ? 'You win!' : 'X wins!' }}
          </template>
          <template v-else-if="status === 'O'">
            {{ gameMode === 'vs-computer' ? 'Computer wins!' : 'O wins!' }}
          </template>
          <template v-else>Draw!</template>
        </h2>
        <p id="game-over-description" class="text-slate-400 text-sm mb-6">
          {{
            status === 'draw'
              ? "It's a tie. No winner this time."
              : status === 'X' && gameMode === 'vs-computer'
                ? 'You beat the computer!'
                : status === 'O' && gameMode === 'vs-computer'
                  ? 'Better luck next time!'
                  : 'Great game!'
          }}
        </p>
        <button
          type="button"
          class="w-full px-6 py-3 rounded-xl font-semibold text-slate-100 bg-linear-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 border border-amber-500/50 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          @click="emit('playAgain')"
        >
          Play again
        </button>
      </div>
    </div>
  </Teleport>
</template>
