import { useState, useEffect, useRef } from 'react';

export function useContextualEasterEggs() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showGoldPixel, setShowGoldPixel] = useState(false);
  const lastToastTime = useRef<number>(0);
  const scrollUpCount = useRef<number>(0);
  const lastScrollY = useRef<number>(0);

  const triggerToast = (msg: string) => {
    const now = Date.now();
    // Enforce minimum 45-second spacing between any contextual warnings
    if (now - lastToastTime.current < 45000) return;
    lastToastTime.current = now;
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  useEffect(() => {
    // 1. Idle 20-second timer for gold pixel
    let idleTimer: any = null;
    const resetIdle = () => {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        const now = Date.now();
        if (now - lastToastTime.current > 45000) {
          setShowGoldPixel(true);
        }
      }, 20000);
    };

    window.addEventListener('mousemove', resetIdle);
    window.addEventListener('keydown', resetIdle);
    window.addEventListener('scroll', resetIdle);
    resetIdle();

    // 2. Scroll speed & direction detector
    let lastTime = Date.now();
    const handleScroll = () => {
      const currentY = window.scrollY;
      const currentTime = Date.now();
      const deltaY = currentY - lastScrollY.current;
      const deltaTime = currentTime - lastTime;

      // Fast downward scrolling velocity check
      if (deltaTime > 0 && Math.abs(deltaY) > 800 && currentY > 600) {
        triggerToast('where are you going?');
      }

      // Repeated upward scrolling check
      if (deltaY < -40) {
        scrollUpCount.current += 1;
        if (scrollUpCount.current >= 4 && currentY > 400) {
          triggerToast('something you missed?');
          scrollUpCount.current = 0;
        }
      } else if (deltaY > 20) {
        scrollUpCount.current = 0;
      }

      lastScrollY.current = currentY;
      lastTime = currentTime;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (idleTimer) clearTimeout(idleTimer);
      window.removeEventListener('mousemove', resetIdle);
      window.removeEventListener('keydown', resetIdle);
      window.removeEventListener('scroll', resetIdle);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleGoldPixelClick = () => {
    setShowGoldPixel(false);
    triggerToast('caught me.');
  };

  const handleLogoHoverLong = () => {
    triggerToast("yes, it's a question mark.");
  };

  return {
    toastMessage,
    showGoldPixel,
    handleGoldPixelClick,
    handleLogoHoverLong,
    triggerToast
  };
}
