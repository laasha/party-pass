// Haptic Vibration Feedback Utility for Mobile Web

export const triggerHaptic = (pattern: number | number[] = 30) => {
  if (typeof window !== 'undefined' && 'navigator' in window && 'vibrate' in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch (e) {
      // Haptics not supported or permission denied
    }
  }
};

export const hapticSuccess = () => triggerHaptic([30, 40, 30]);
export const hapticWarning = () => triggerHaptic([50, 100, 50]);
export const hapticError = () => triggerHaptic([100, 50, 100]);
export const hapticExplosion = () => triggerHaptic([100, 50, 100, 50, 200]);

export const Haptics = {
  impact: hapticSuccess,
  vibrate: triggerHaptic,
  success: hapticSuccess,
  warning: hapticWarning,
  error: hapticError,
  explosion: hapticExplosion,
  passPhone: hapticSuccess,
  revealRole: () => triggerHaptic(40)
};
