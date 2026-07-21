import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  isTransitioning: boolean;
  origin: { x: number; y: number } | null;
}

export const ThemeTransitionOverlay: React.FC<Props> = ({ isTransitioning, origin }) => {
  if (!isTransitioning) return null;

  const defaultOrigin = { x: window.innerWidth - 80, y: 40 };
  const point = origin || defaultOrigin;

  return (
    <AnimatePresence>
      <motion.div
        key="theme-pulse-overlay"
        initial={{
          scale: 0,
          opacity: 0.6
        }}
        animate={{
          scale: 3.5,
          opacity: 0
        }}
        transition={{
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1]
        }}
        style={{
          position: 'fixed',
          top: point.y - 150,
          left: point.x - 150,
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          border: '2px solid #C89B3C',
          background: 'radial-gradient(circle, rgba(200, 155, 60, 0.25) 0%, rgba(200, 155, 60, 0) 70%)',
          zIndex: 9998,
          pointerEvents: 'none'
        }}
      />
    </AnimatePresence>
  );
};
