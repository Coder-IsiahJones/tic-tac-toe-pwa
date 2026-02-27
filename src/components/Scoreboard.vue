<script setup lang="ts">
import type { GameMode } from './GameModeMenu.vue'

defineProps<{
  winsX: number
  winsO: number
  gameMode: GameMode
}>()

const emit = defineEmits<{
  'reset-scores': []
}>()
</script>

<template>
  <div class="flex items-center gap-2">
    <div
      class="flex items-stretch rounded-lg overflow-hidden border border-slate-600/50 bg-slate-800/60 backdrop-blur-sm shadow-inner"
      role="status"
      :aria-label="
        gameMode === 'vs-computer'
          ? `Score: You ${winsX}, Computer ${winsO}`
          : `Score: X ${winsX}, O ${winsO}`
      "
    >
      <div
        class="flex flex-col items-center justify-center min-w-[56px] sm:min-w-[64px] px-3 py-1.5 bg-amber-500/10 border-r border-amber-400/20"
      >
        <span class="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-amber-400/80">
          {{ gameMode === 'vs-computer' ? 'You' : 'X' }}
        </span>
        <span class="text-base sm:text-lg font-bold tabular-nums text-amber-300" aria-hidden="true">
          {{ winsX }}
        </span>
      </div>
      <div
        class="flex flex-col items-center justify-center min-w-[56px] sm:min-w-[64px] px-3 py-1.5 bg-cyan-500/10"
      >
        <span class="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-cyan-400/80">
          {{ gameMode === 'vs-computer' ? 'Computer' : 'O' }}
        </span>
        <span class="text-base sm:text-lg font-bold tabular-nums text-cyan-300" aria-hidden="true">
          {{ winsO }}
        </span>
      </div>
    </div>
    <button
      v-if="winsX > 0 || winsO > 0"
      type="button"
      class="text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 rounded px-2 py-1"
      @click="emit('reset-scores')"
    >
      Reset
    </button>
  </div>
</template>
