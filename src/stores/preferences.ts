import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

const STORAGE_KEY = 'tic-tac-toe-preferences';

export interface PreferencesState {
  reduceMotion: boolean;
}

function loadPreferences(): PreferencesState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PreferencesState>;
      return {
        reduceMotion: parsed.reduceMotion ?? false,
      };
    }
  } catch {
    // ignore invalid or missing storage
  }
  return { reduceMotion: false };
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

  function setReduceMotion(value: boolean): void {
    reduceMotion.value = value;
  }

  watch(
    () => {
      return { reduceMotion: reduceMotion.value };
    },
    (state) => {
      return savePreferences(state);
    },
    { deep: true },
  );

  return { reduceMotion, setReduceMotion };
});
