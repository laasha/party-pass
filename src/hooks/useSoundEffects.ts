import { useCallback, useMemo, useRef } from 'react';
import { useSettingsStore } from '../store/useSettingsStore';

export const useSoundEffects = () => {
  const { soundEnabled, vibrationEnabled } = useSettingsStore();
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const vibrate = useCallback((pattern: number | number[] = 50) => {
    if (!vibrationEnabled || typeof window === 'undefined') return;
    if ('vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Safe fallback
      }
    }
  }, [vibrationEnabled]);

  const playSynthSound = useCallback((type: 'tick' | 'gong' | 'flip' | 'correct' | 'wrong' | 'win' | 'reveal' | 'alert') => {
    if (!soundEnabled || typeof window === 'undefined') return;

    try {
      const ctx = getContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      if (type === 'tick') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'flip') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(250, now);
        osc.frequency.exponentialRampToValueAtTime(550, now + 0.1);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === 'correct') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === 'wrong') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.setValueAtTime(160, now + 0.08);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (type === 'gong') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(180, now);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.0);
      } else if (type === 'reveal') {
        const notes = [392, 523.25, 659.25]; // G4, C5, E5
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const startTime = now + idx * 0.06;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, startTime);
          gain.gain.setValueAtTime(0.18, startTime);
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(startTime);
          osc.stop(startTime + 0.25);
        });
      } else if (type === 'alert') {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.type = 'sawtooth';
        osc2.type = 'sawtooth';
        osc1.frequency.setValueAtTime(140, now);
        osc2.frequency.setValueAtTime(147, now);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.35);
        osc2.stop(now + 0.35);
      } else if (type === 'win') {
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5 E5 G5 C6
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const startTime = now + i * 0.09;
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, startTime);
          gain.gain.setValueAtTime(0.2, startTime);
          gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(startTime);
          osc.stop(startTime + 0.35);
        });
      }
    } catch {
      // Ignore web audio exceptions if audio context locked
    }
  }, [getContext, soundEnabled]);

  const playTick = useCallback(() => { playSynthSound('tick'); vibrate(15); }, [playSynthSound, vibrate]);
  const playGong = useCallback(() => { playSynthSound('gong'); vibrate([80, 40, 80]); }, [playSynthSound, vibrate]);
  const playFlip = useCallback(() => { playSynthSound('flip'); vibrate(25); }, [playSynthSound, vibrate]);
  const playCorrect = useCallback(() => { playSynthSound('correct'); vibrate([30, 30]); }, [playSynthSound, vibrate]);
  const playWrong = useCallback(() => { playSynthSound('wrong'); vibrate(100); }, [playSynthSound, vibrate]);
  const playReveal = useCallback(() => { playSynthSound('reveal'); vibrate([40, 40, 40]); }, [playSynthSound, vibrate]);
  const playAlert = useCallback(() => { playSynthSound('alert'); vibrate([90, 40, 90]); }, [playSynthSound, vibrate]);
  const playWin = useCallback(() => { playSynthSound('win'); vibrate([100, 50, 100, 50, 150]); }, [playSynthSound, vibrate]);

  return useMemo(() => ({
    playTick,
    playGong,
    playFlip,
    playCorrect,
    playWrong,
    playReveal,
    playAlert,
    playWin,
    vibrate
  }), [playTick, playGong, playFlip, playCorrect, playWrong, playReveal, playAlert, playWin, vibrate]);
};
