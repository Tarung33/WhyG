import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const GMeaningCycle: React.FC = () => {
  const [index, setIndex] = useState(0);

  const words = [
    'Genius?',
    'Good?',
    'Gravity?',
    'Garage?',
    'Go?',
    'Goose?',
    'Galactic?',
    'Graviton?',
    'Good question.',
    'Next.'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-12">

      {/* Left Column: Large Editorial Question */}
      <div className="lg:col-span-6 space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-[#C89B3C] font-bold">
          05.1 / SPECULATION
        </span>
        <h3 className="font-display font-extrabold text-4xl sm:text-6xl text-[#0A0A0A] dark:text-white tracking-tight leading-none">
          WHAT DOES <br />
          THE G MEAN?
        </h3>
      </div>

      {/* Right Column: Creative Kinetic Morphing G Box */}
      <div className="lg:col-span-6 h-64 relative rounded-3xl bg-[#F7F7F5] dark:bg-[#111111] border border-[#E5E5E2] dark:border-[#292929] overflow-hidden flex items-center justify-center">

        {/* Kinetic background glow */}
        <div className="absolute inset-0 bg-radial from-[#C89B3C]/10 via-transparent to-transparent opacity-60 pointer-events-none" />

        {/* Large kinetic background letter 'G' */}
        <div className="absolute -right-8 -bottom-16 text-[220px] font-extrabold font-display text-black/[0.03] dark:text-white/[0.02] select-none pointer-events-none">
          G
        </div>

        {/* Morphing Word Display */}
        <div className="text-center z-10 px-6">
          <AnimatePresence mode="wait">
            <motion.h4
              key={index}
              initial={{ y: 15, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -15, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="font-display font-extrabold text-5xl sm:text-6xl text-[#C89B3C] tracking-tight leading-none"
            >
              {words[index]}
            </motion.h4>
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
};
