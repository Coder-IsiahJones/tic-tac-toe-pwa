# Tic Tac Toe

A modern Tic Tac Toe game built with Vue 3, featuring single-player vs. AI, local two-player, and a polished PWA-ready experience.

![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-Beta-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwindcss)

## Features

- **Two game modes**
  - **Two player** — Local multiplayer, take turns on the same device
  - **vs. Computer** — Single player with configurable AI difficulty (easy, medium, hard)
- **AI opponent** — Minimax-based algorithm; hard mode is unbeatable
- **Undo moves** — Step back one (two-player) or two (vs. computer) moves
- **Stats & scoreboard** — Per-mode win/draw tracking stored in localStorage
- **Sound effects** — Move, win, and draw sounds (toggleable)
- **Accessibility** — ARIA labels, keyboard focus, reduce motion option
- **PWA** — Installable with offline support via Workbox
- **Responsive** — Works on desktop, tablet, and mobile

## Tech Stack

| Layer        | Stack                            |
| ------------ | --------------------------------- |
| Framework    | Vue 3 (Composition API)           |
| Build        | Vite (beta)                      |
| Language     | TypeScript                       |
| Styling      | Tailwind CSS 4                   |
| State        | Pinia                            |
| UI components| PrimeVue                         |
| Icons        | Lucide Vue                        |
| PWA          | vite-plugin-pwa (Workbox)        |
| Testing      | Vitest (unit), Playwright (e2e)  |
| Linting      | ESLint, oxlint, oxfmt            |

## Project Setup

**Node:** `^20.19.0 || >=22.12.0` (see `engines` in `package.json`)

```sh
pnpm install
```

## Scripts

| Command          | Description                                  |
| ---------------- | -------------------------------------------- |
| `pnpm dev`       | Start dev server with HMR                    |
| `pnpm build`     | Type-check, compile, and minify for prod     |
| `pnpm preview`   | Preview production build locally             |
| `pnpm test:unit` | Run unit tests (Vitest)                      |
| `pnpm test:e2e`  | Run end-to-end tests (Playwright)            |
| `pnpm lint`      | Lint with oxlint + ESLint                    |
| `pnpm format`    | Format with oxfmt                            |

### E2E tests (Playwright)

```sh
# Install browsers (first run only)
npx playwright install

# Build before running e2e
pnpm build
pnpm test:e2e

# Run on Chromium only
pnpm test:e2e --project=chromium

# Run a specific file
pnpm test:e2e tests/example.spec.ts

# Debug mode
pnpm test:e2e --debug
```

## Project Structure

```
src/
├── components/       # Vue components
│   ├── GameBoard.vue
│   ├── GameModeMenu.vue
│   ├── GameOverModal.vue
│   ├── GameScoreboard.vue
│   └── GameStatus.vue
├── composables/      # Shared logic
│   ├── useSoundEffects.ts
│   ├── useTicTacToe.ts      # Game state & rules
│   └── useTicTacToeAI.ts    # Minimax AI
├── stores/
│   ├── preferences.ts       # Settings (sound, reduce motion, AI difficulty)
│   └── stats.ts             # Win/draw stats per mode
├── router/
├── App.vue
└── main.ts
```

## Configuration

- **Vite:** [vite.config.ts](./vite.config.ts) — Plugins, aliases, PWA
- **TypeScript:** [tsconfig.json](./tsconfig.json)
- **Tailwind:** Uses `@tailwindcss/vite` (Tailwind v4)
- **ESLint:** [eslint.config.ts](./eslint.config.ts)

## IDE Setup

**[VS Code](https://code.visualstudio.com/)** + [Vue (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) — disable Vetur if installed.

### Browser DevTools

- **Chrome/Edge/Brave:** [Vue DevTools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- **Firefox:** [Vue DevTools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

---

## License

Private project. © 2025
