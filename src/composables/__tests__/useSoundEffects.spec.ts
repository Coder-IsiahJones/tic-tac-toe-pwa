import { describe, it, expect } from 'vitest';
import { ref } from 'vue';

import { useSoundEffects } from '../useSoundEffects';

describe('useSoundEffects', () => {
  it('does not throw when disabled and play functions are called', () => {
    const enabled = ref(false);
    const { playMove, playWin, playDraw } = useSoundEffects(enabled);

    expect(() => {
      playMove();
      playWin();
      playDraw();
    }).not.toThrow();
  });

  it('exposes playMove, playWin, playDraw functions', () => {
    const { playMove, playWin, playDraw } = useSoundEffects(() => {
      return false;
    });

    expect(typeof playMove).toBe('function');
    expect(typeof playWin).toBe('function');
    expect(typeof playDraw).toBe('function');
  });
});
