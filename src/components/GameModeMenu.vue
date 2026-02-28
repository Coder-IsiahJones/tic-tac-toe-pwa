<script setup lang="ts">
export type GameMode = 'two-player' | 'vs-computer';

defineEmits<{
  'select-mode': [mode: GameMode];
}>();
</script>

<template>
  <div
    class="relative z-10 flex flex-col items-center gap-8"
    role="menu"
    aria-label="Choose game mode"
  >
    <p class="text-lg sm:text-xl text-slate-300 text-center">Choose how you want to play</p>
    <div class="flex flex-col sm:flex-row gap-4 sm:gap-6">
      <button
        type="button"
        role="menuitem"
        class="flex flex-col items-center gap-3 min-w-[200px] px-8 py-6 rounded-2xl bg-slate-800/80 backdrop-blur-sm border border-slate-600/50 shadow-lg hover:bg-slate-700/80 hover:border-cyan-500/30 hover:shadow-[0_0_24px_rgba(34,211,238,0.15)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        @click="$emit('select-mode', 'vs-computer')"
      >
        <span
          class="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-2xl"
          aria-hidden="true"
        >
          O
        </span>
        <span class="text-lg font-semibold text-slate-100">Single player</span>
        <span class="text-sm text-slate-400 text-center">Play vs computer</span>
      </button>
      <button
        type="button"
        role="menuitem"
        class="flex flex-col items-center gap-3 min-w-[200px] px-8 py-6 rounded-2xl bg-slate-800/80 backdrop-blur-sm border border-slate-600/50 shadow-lg hover:bg-slate-700/80 hover:border-amber-500/30 hover:shadow-[0_0_24px_rgba(251,191,36,0.15)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        @click="$emit('select-mode', 'two-player')"
      >
        <span
          class="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-300 text-2xl"
          aria-hidden="true"
        >
          X
        </span>
        <span class="text-lg font-semibold text-slate-100">Two player</span>
        <span class="text-sm text-slate-400 text-center">Play with a friend</span>
      </button>
    </div>
  </div>
</template>
