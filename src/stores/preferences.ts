import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

import type { AIDifficulty } from '../composables/useTicTacToeAI';

const STORAGE_KEY = 'tic-tac-toe-preferences';

export interface PreferencesState {
  reduceMotion: boolean;
  aiDifficulty: AIDifficulty;
  soundEnabled: boolean;
}

function loadPreferences(): PreferencesState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PreferencesState>;
      return {
        reduceMotion: parsed.reduceMotion ?? false,
        aiDifficulty: parsed.aiDifficulty ?? 'medium',
        soundEnabled: parsed.soundEnabled ?? true,
      };
    }
  } catch {
    // ignore invalid or missing storage
  }
  return { reduceMotion: false, aiDifficulty: 'medium', soundEnabled: true };
}

function savePreferences(state: PreferencesState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota or disabled storage
  }
}

export const usePreferencesStore = defineStore('preferences', () => {
  const stored = loadPreferences();
  const reduceMotion = ref(stored.reduceMotion);
  const aiDifficulty = ref<AIDifficulty>(stored.aiDifficulty);
  const soundEnabled = ref(stored.soundEnabled);

  function setReduceMotion(value: boolean): void {
    reduceMotion.value = value;
  }

  function setAIDifficulty(value: AIDifficulty): void {
    aiDifficulty.value = value;
  }

  function setSoundEnabled(value: boolean): void {
    soundEnabled.value = value;
  }

  watch(
    () => {
      return {
        reduceMotion: reduceMotion.value,
        aiDifficulty: aiDifficulty.value,
        soundEnabled: soundEnabled.value,
      };
    },
    (state) => {
      return savePreferences(state);
    },
    { deep: true },
  );

  return {
    reduceMotion,
    setReduceMotion,
    aiDifficulty,
    setAIDifficulty,
    soundEnabled,
    setSoundEnabled,
  };
});
