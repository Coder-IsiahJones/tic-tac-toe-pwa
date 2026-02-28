# Tic Tac Toe — Agent Context

This project is a **Vue 3 + TypeScript** Tic Tac Toe app (PWA). Use this file for project structure, commands, and conventions when making changes.

## Commands

- **Package manager:** `pnpm` (never `npm` or `yarn`)
- **Dev:** `pnpm dev`
- **Build:** `pnpm build` (runs type-check then Vite build)
- **Unit tests:** `pnpm test:unit` (Vitest)
- **E2E tests:** `pnpm build` then `pnpm test:e2e` (Playwright)
- **Lint:** `pnpm lint` (oxlint + ESLint)
- **Format:** `pnpm format` (oxfmt)

## Structure

- `src/components/` — Vue components (GameBoard, GameStatus, etc.)
- `src/composables/` — Shared logic (useTicTacToe, useTicTacToeAI, useSoundEffects)
- `src/stores/` — Pinia stores (preferences, stats)
- `src/__tests__/` — Unit tests for components
- `src/composables/__tests__/`, `src/stores/__tests__/` — Tests for composables and stores
- E2E tests live in the repo root under `e2e/` (Playwright)

## Conventions

- Vue: Composition API, `<script setup lang="ts">`. Type props and emits with `defineProps<T>()` and `defineEmits<T>()`.
- State: Pinia; use `storeToRefs()` when destructuring in components.
- Styling: Tailwind CSS; PrimeVue for controls (e.g. ToggleSwitch).
- Tests: Vitest + Vue Test Utils; test user-visible behavior, use `createPinia()` and `setActivePinia()` in `beforeEach` when the component uses a store.

## Do not

- Change package manager or add npm/yarn lockfiles.
- Use class components or Options API unless fixing existing code.
- Mock Vue or Pinia internals in tests; mock at boundaries (e.g. sound, storage) if needed.
