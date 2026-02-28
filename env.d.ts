/// <reference types="vite/client" />

declare module '@primeuix/themes/aura' {
  import type { Preset } from '@primeuix/themes/types';
  const preset: Preset;
  export default preset;
}

declare module 'virtual:pwa-register' {
  export function registerSW(options?: {
    immediate?: boolean;
  }): (reloadPage?: boolean) => Promise<void>;
}
