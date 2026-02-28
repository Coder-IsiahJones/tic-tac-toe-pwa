<script setup lang="ts">
import type { GameMode } from './GameModeMenu.vue';

defineProps<{
  winsX: number;
  winsO: number;
  gameMode: GameMode;
}>();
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
        class="flex w-[84px] sm:w-[96px] flex-col items-center justify-center px-3 py-1.5 bg-amber-500/10 border-r border-amber-400/20"
      >
        <span class="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-amber-400/80">
          {{ gameMode === 'vs-computer' ? 'You' : 'X' }}
        </span>
        <span class="text-base sm:text-lg font-bold tabular-nums text-amber-300" aria-hidden="true">
          {{ winsX }}
        </span>
      </div>
      <div
        class="flex w-[84px] sm:w-[96px] flex-col items-center justify-center px-3 py-1.5 bg-cyan-500/10"
      >
        <span class="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-cyan-400/80">
          {{ gameMode === 'vs-computer' ? 'Computer' : 'O' }}
        </span>
        <span class="text-base sm:text-lg font-bold tabular-nums text-cyan-300" aria-hidden="true">
          {{ winsO }}
        </span>
      </div>
    </div>
  </div>
</template>
