import type { MaybeRefOrGetter } from 'vue';
import { toValue } from 'vue';

let audioContext: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (typeof Ctx !== 'function') {
    return null;
  }

  if (!audioContext) {
    try {
      audioContext = new Ctx();
    } catch {
      return null;
    }
  }
  return audioContext;
}

function playTone(
  frequency: number,
  durationMs: number,
  volume = 0.15,
  type: OscillatorType = 'sine',
): void {
  const ctx = getContext();
  if (!ctx) {
    return;
  }

  try {
    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    gainNode.gain.setValueAtTime(volume, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + durationMs / 1000);

    oscillator.start(now);
    oscillator.stop(now + durationMs / 1000);
  } catch {
    // ignore if context is suspended or unavailable
  }
}

export function useSoundEffects(enabled: MaybeRefOrGetter<boolean>) {
  function playMove(): void {
    if (!toValue(enabled)) {
      return;
    }
    playTone(440, 80, 0.12);
  }

  function playWin(): void {
    if (!toValue(enabled)) {
      return;
    }

    const ctx = getContext();
    if (!ctx) {
      return;
    }

    try {
      const now = ctx.currentTime;
      const freqs = [523, 659, 784];
      freqs.forEach((freq, i) => {
        const start = now + i * 0.08;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.14, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
        osc.start(start);
        osc.stop(start + 0.12);
      });
    } catch {
      // ignore if context is suspended or unavailable
    }
  }

  function playDraw(): void {
    if (!toValue(enabled)) {
      return;
    }
    playTone(330, 200, 0.1, 'sine');
  }

  return { playMove, playWin, playDraw };
}
