import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Sparkles, Compass } from 'lucide-react';

export const StupidButton: React.FC = () => {
  const [phase, setPhase] = useState<number>(0);
  // Phase 0: Initial state "DO NOT PRESS."
  // Phase 1: Button duplicates into 3 jittery buttons
  // Phase 2: Screen 3D gravity tilt & grid matrix chaos
  // Phase 3: Gold particle burst & snap back recovery

  const [message, setMessage] = useState<string | null>(null);

  const handleFirstPress = () => {
    setPhase(1);
    setMessage("Wait... why are there three now?");
  };

  const handleSubsequentPress = (btnIndex: number) => {
    if (phase === 1) {
      setPhase(2);
      setMessage("GRAVITY WAS JUST AN ASSUMPTION.");

      // Snap back after 3 seconds
      setTimeout(() => {
        setPhase(3);
        setMessage("Who said websites need to be straight?");
        setTimeout(() => {
          setPhase(0);
          setMessage("Sorry.");
          setTimeout(() => setMessage(null), 2500);
        }, 2000);
      }, 3000);
    }
  };

  return (
    <div className="relative py-24 bg-[#F7F7F5] dark:bg-[#111111] border-y border-[#E5E5E2] dark:border-[#292929] overflow-hidden flex flex-col items-center justify-center text-center">
      
      {/* Phase 2 Chaos Overlay - Screen Tilt & Gold Matrix Lines */}
      {phase === 2 && (
        <motion.div
          initial={{ rotate: 0, scale: 0.95 }}
          animate={{ rotate: [0, -8, 8, -4, 0], scale: 1.05 }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
          className="fixed inset-0 z-[9990] bg-[#0A0A0A]/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-white pointer-events-none"
        >
          <div className="space-y-6 max-w-2xl text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 rounded-full border-4 border-dashed border-[#C89B3C] mx-auto flex items-center justify-center"
            >
              <Compass className="w-8 h-8 text-[#C89B3C]" />
            </motion.div>

            <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-[#C89B3C] tracking-tight">
              GRAVITY WAS JUST AN ASSUMPTION.
            </h2>

            <p className="font-mono text-xs uppercase tracking-widest text-gray-300">
              [WEBSITE ORIENTATION DE-STABILIZED]
            </p>
          </div>
        </motion.div>
      )}

      {/* Main Interactive Button Area */}
      <div className="relative z-20 space-y-6 flex flex-col items-center max-w-md w-full px-6">
        
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[#C89B3C]" />
          <span className="font-mono text-xs text-[#6B6B68] dark:text-[#999995] uppercase tracking-widest font-bold">
            EXPERIMENTAL BUTTON
          </span>
        </div>

        {/* Phase 0: Single Button */}
        {phase === 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleFirstPress}
            data-cursor="TRY"
            className="px-8 py-4 rounded-full bg-[#0A0A0A] dark:bg-white text-white dark:text-black font-mono text-xs font-extrabold uppercase tracking-widest hover:bg-[#C89B3C] dark:hover:bg-[#C89B3C] hover:text-white transition-all shadow-lg shadow-[#0A0A0A]/10"
          >
            DO NOT PRESS.
          </motion.button>
        )}

        {/* Phase 1: 3 Duplicated Jittery Buttons */}
        {phase === 1 && (
          <div className="flex flex-wrap items-center justify-center gap-4 py-4">
            {[1, 2, 3].map((num) => (
              <motion.button
                key={num}
                animate={{
                  x: [0, (num % 2 === 0 ? 12 : -12), 0],
                  y: [0, (num === 2 ? -8 : 8), 0]
                }}
                transition={{ duration: 0.6, repeat: Infinity }}
                onClick={() => handleSubsequentPress(num)}
                data-cursor="WHY?"
                className="px-6 py-3 rounded-full bg-[#C89B3C] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#927029] transition-all shadow-md"
              >
                DO NOT PRESS #{num}
              </motion.button>
            ))}
          </div>
        )}

        {/* Phase 3: Gold Sparkle Recovery */}
        {phase === 3 && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2 text-[#C89B3C] font-mono text-xs font-bold"
          >
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>ALIGNING GRID LINES...</span>
          </motion.div>
        )}

        {/* Dynamic Status Message */}
        <AnimatePresence mode="wait">
          {message && (
            <motion.p
              key={message}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="font-mono text-xs text-[#C89B3C] font-bold tracking-wider"
            >
              “{message}”
            </motion.p>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
