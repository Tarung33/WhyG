import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Hide custom cursor on touch screens / mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Determine element under cursor
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorAttr = target.closest('[data-cursor]')?.getAttribute('data-cursor');
      const isInteractive = !!target.closest('a, button, input, [role="button"], [data-cursor]');

      if (cursorAttr) {
        setCursorText(cursorAttr);
        setIsHovered(true);
      } else if (isInteractive) {
        setCursorText(null);
        setIsHovered(true);
      } else {
        setCursorText(null);
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  if (isMobile) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center font-mono text-[10px] uppercase font-bold tracking-widest"
      animate={{
        x: position.x - (cursorText ? 24 : isHovered ? 16 : 5),
        y: position.y - (cursorText ? 24 : isHovered ? 16 : 5),
        width: cursorText ? 48 : isHovered ? 32 : 10,
        height: cursorText ? 48 : isHovered ? 32 : 10,
      }}
      transition={{
        type: 'spring',
        damping: 30,
        stiffness: 400,
        mass: 0.2
      }}
    >
      <div
        className={`w-full h-full rounded-full transition-colors duration-200 flex items-center justify-center ${
          cursorText
            ? 'bg-[#C89B3C] text-white shadow-lg shadow-[#C89B3C]/30'
            : isHovered
            ? 'bg-black/10 dark:bg-white/20 border border-black/30 dark:border-white/40 backdrop-blur-xs'
            : 'bg-[#0A0A0A] dark:bg-[#F5F3EE]'
        }`}
      >
        {cursorText && <span className="scale-90 select-none">{cursorText}</span>}
      </div>
    </motion.div>
  );
};
