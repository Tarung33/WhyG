import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const FineMoment: React.FC = () => {
  const [stage, setStage] = useState<number>(0);
  // Stage 0: FINE.
  // Stage 1: FINE?
  // Stage 2: REALLY?

  const handleMouseEnter = () => {
    setStage(1);
    setTimeout(() => {
      setStage(2);
    }, 600);
  };

  const handleMouseLeave = () => {
    setTimeout(() => {
      setStage(0);
    }, 400);
  };

  return (
    <section className="py-24 border-y border-[#E5E5E2] dark:border-[#292929] bg-[#F7F7F5] dark:bg-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 text-center flex flex-col items-center justify-center space-y-6">
        
        {/* Label text */}
        <p className="font-mono text-xs uppercase tracking-widest text-[#6B6B68] dark:text-[#999995]">
          EVERYTHING SEEMS FINE.
        </p>

        {/* Hover distortion trigger word */}
        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          data-cursor="WHY?"
          className="cursor-pointer py-4 px-8 select-none"
        >
          <motion.h2
            key={stage}
            initial={{ scale: 0.95, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className={`font-display font-extrabold text-6xl sm:text-8xl md:text-9xl tracking-tight transition-colors duration-200 ${
              stage === 0
                ? 'text-[#0A0A0A] dark:text-[#F5F3EE]'
                : stage === 1
                ? 'text-[#C89B3C] italic scale-105'
                : 'text-[#927029] dark:text-[#E2BD67] underline decoration-wavy decoration-[#C89B3C]'
            }`}
          >
            {stage === 0 && 'FINE.'}
            {stage === 1 && 'FINE?'}
            {stage === 2 && 'REALLY?'}
          </motion.h2>
        </div>

        {/* Subtle conclusion sentence */}
        <p className="font-sans text-lg sm:text-xl text-[#6B6B68] dark:text-[#999995] font-normal max-w-md">
          That’s usually where we start.
        </p>

      </div>
    </section>
  );
};
