import { useState, useEffect } from 'react';

/**
 * Custom hook to detect device orientation flip (flip face down / turn upside down)
 * and provide double-tap privacy shield toggle.
 */
export const useDeviceOrientationPeek = () => {
  const [isFaceDown, setIsFaceDown] = useState(false);
  const [isPrivacyMasked, setIsPrivacyMasked] = useState(false);

  useEffect(() => {
    const handleOrientation = (event: DeviceOrientationEvent) => {
      // Gamma or Beta flip detection (phone turned over)
      if (event.beta !== null) {
        if (Math.abs(event.beta) > 150 || (event.gamma !== null && Math.abs(event.gamma) > 150)) {
          setIsFaceDown(true);
        } else {
          setIsFaceDown(false);
        }
      }
    };

    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation);
    }

    return () => {
      if (window.DeviceOrientationEvent) {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
    };
  }, []);

  const togglePrivacyMask = () => {
    setIsPrivacyMasked(prev => !prev);
  };

  return {
    isFaceDown,
    isPrivacyMasked,
    togglePrivacyMask
  };
};
