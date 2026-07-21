import { useState, useEffect } from 'react';

export type ThemeMode = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('whyg_theme') as ThemeMode;
      if (saved) return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionOrigin, setTransitionOrigin] = useState<{ x: number; y: number } | null>(null);
  const [targetTheme, setTargetTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('whyg_theme', theme);
  }, [theme]);

  const toggleTheme = (e?: React.MouseEvent) => {
    const nextTheme: ThemeMode = theme === 'light' ? 'dark' : 'light';
    setTargetTheme(nextTheme);

    if (e && e.currentTarget) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      setTransitionOrigin({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      });
    } else {
      setTransitionOrigin({ x: window.innerWidth - 80, y: 40 });
    }

    // Instantly apply theme change to DOM for maximum responsiveness
    setTheme(nextTheme);

    // Trigger physical liquid expansion effect overlay
    setIsTransitioning(true);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 700);
  };

  return {
    theme,
    toggleTheme,
    isTransitioning,
    transitionOrigin,
    targetTheme
  };
}
