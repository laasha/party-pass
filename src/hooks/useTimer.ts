import { useState, useEffect, useRef, useCallback } from 'react';
import { useSoundEffects } from './useSoundEffects';

interface UseTimerOptions {
  initialSeconds: number;
  onTimeUp?: () => void;
  autoStart?: boolean;
}

export const useTimer = ({ initialSeconds, onTimeUp, autoStart = false }: UseTimerOptions) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const targetEndTimeRef = useRef<number | null>(null);
  const { playTick, playGong } = useSoundEffects();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = useCallback((overrideSeconds?: number) => {
    const secs = overrideSeconds !== undefined ? overrideSeconds : (timeLeft > 0 ? timeLeft : initialSeconds);
    targetEndTimeRef.current = Date.now() + secs * 1000;
    setTimeLeft(secs);
    setIsRunning(true);
  }, [initialSeconds, timeLeft]);

  const pauseTimer = useCallback(() => {
    setIsRunning(false);
    targetEndTimeRef.current = null;
  }, []);

  const resetTimer = useCallback((newSeconds?: number) => {
    setIsRunning(false);
    const secs = newSeconds !== undefined ? newSeconds : initialSeconds;
    targetEndTimeRef.current = null;
    setTimeLeft(secs);
  }, [initialSeconds]);

  const resetAndStart = useCallback((newSeconds?: number) => {
    const secs = newSeconds !== undefined ? newSeconds : initialSeconds;
    targetEndTimeRef.current = Date.now() + secs * 1000;
    setTimeLeft(secs);
    setIsRunning(true);
  }, [initialSeconds]);

  const addTime = useCallback((seconds: number) => {
    setTimeLeft((prev) => {
      const nextSecs = prev + seconds;
      if (targetEndTimeRef.current) {
        targetEndTimeRef.current += seconds * 1000;
      }
      return nextSecs;
    });
  }, []);

  useEffect(() => {
    if (autoStart && !targetEndTimeRef.current) {
      targetEndTimeRef.current = Date.now() + initialSeconds * 1000;
    }
  }, [autoStart, initialSeconds]);

  useEffect(() => {
    if (isRunning) {
      if (!targetEndTimeRef.current) {
        targetEndTimeRef.current = Date.now() + timeLeft * 1000;
      }

      timerRef.current = setInterval(() => {
        if (!targetEndTimeRef.current) return;
        const now = Date.now();
        const diffMs = targetEndTimeRef.current - now;
        const remaining = Math.max(0, Math.ceil(diffMs / 1000));

        setTimeLeft(remaining);

        if (remaining <= 0) {
          if (timerRef.current) clearInterval(timerRef.current);
          setIsRunning(false);
          targetEndTimeRef.current = null;
          playGong();
          if (onTimeUp) onTimeUp();
        } else if (remaining <= 5) {
          playTick();
        }
      }, 250);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, onTimeUp, playGong, playTick, timeLeft]);

  return {
    timeLeft,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    resetAndStart,
    addTime,
    progress: ((initialSeconds - Math.min(initialSeconds, timeLeft)) / initialSeconds) * 100
  };
};
