<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  board: readonly string[];
  disabled: boolean;
  winningLine: readonly [number, number, number] | null;
  isDraw?: boolean;
}>();

const emit = defineEmits<{
  'cell-click': [index: number];
}>();

const gridRef = ref<HTMLElement | null>(null);

function focusFirstCell(): void {
  gridRef.value?.querySelector<HTMLButtonElement>('button')?.focus();
}

function winCellDelay(
  index: number,
  winningLine: readonly [number, number, number] | null,
): string {
  if (!winningLine || !winningLine.includes(index)) {
    return '0s';
  }
  const position = winningLine.indexOf(index);
  const stagger = position * 0.1;
  return `${stagger}s, ${0.5 + stagger}s`;
}

function drawCellDelay(index: number): string {
  return `${index * 0.04}s`;
}

defineExpose({ focusFirstCell });
</script>

<template>
  <div
    ref="gridRef"
    role="grid"
    aria-label="Tic tac toe board"
    :class="[
      'board-glow relative z-10 inline-grid grid-cols-3 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-slate-800/80 backdrop-blur-sm border border-slate-600/50 shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_25px_50px_-12px_rgba(0,0,0,0.5)] board-contain',
      isDraw && 'board-draw',
    ]"
  >
    <button
      v-for="(cell, index) in board"
      :key="index"
      type="button"
      :disabled="disabled || !!cell"
      :aria-label="`Cell ${index + 1}${cell ? `, ${cell}` : ', empty'}`"
      :style="
        winningLine?.includes(index)
          ? { animationDelay: winCellDelay(index, winningLine) }
          : isDraw
            ? { animationDelay: drawCellDelay(index) }
            : undefined
      "
      :class="[
        'w-20 h-20 sm:w-24 sm:h-24 rounded-xl flex items-center justify-center text-3xl sm:text-4xl font-bold transition-all duration-200',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900',
        cell === 'X' &&
          'cell-mark text-amber-400 bg-amber-500/10 border border-amber-400/30 shadow-[0_0_20px_rgba(251,191,36,0.15)] focus-visible:ring-amber-400/60',
        cell === 'O' &&
          'cell-mark text-cyan-400 bg-cyan-500/10 border border-cyan-400/30 shadow-[0_0_20px_rgba(34,211,238,0.15)] focus-visible:ring-cyan-400/60',
        !cell &&
          'bg-slate-700/80 hover:bg-slate-600/90 hover:scale-105 active:scale-[0.98] border border-slate-500/30 text-slate-400 hover:text-slate-300 focus-visible:ring-slate-400/50 disabled:cursor-not-allowed disabled:hover:scale-100',
        winningLine?.includes(index) &&
          'win-cell ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-800',
        isDraw && !winningLine?.includes(index) && 'draw-cell',
      ]"
      @click="emit('cell-click', index)"
    >
      {{ cell }}
    </button>
  </div>
</template>
