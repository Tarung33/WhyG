import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onComplete: () => void;
}

export const MinimalEntry: React.FC<Props> = ({ onComplete }) => {
  const [phase, setPhase] = useState<number>(0);
  // Phase 0: Pure White + tiny black dot
  // Phase 1: Text "Looking for something?"
  // Phase 2: Text "Us too."
  // Phase 3: Dot turns Gold & leaves ~10 pixels forming "?"
  // Phase 4: Text "WHY?"
  // Phase 5: Fade out reveal homepage

  useEffect(() => {
    // Check if returning user in same session
    const hasSeenEntry = sessionStorage.getItem('whyg_entry_seen');
    if (hasSeenEntry) {
      onComplete();
      return;
    }

    const t1 = setTimeout(() => setPhase(1), 500);  // "Looking for something?"
    const t2 = setTimeout(() => setPhase(2), 1200); // "Us too."
    const t3 = setTimeout(() => setPhase(3), 1800); // Gold transformation & particles
    const t4 = setTimeout(() => setPhase(4), 2400); // "WHY?"
    const t5 = setTimeout(() => {
      sessionStorage.setItem('whyg_entry_seen', 'true');
      setPhase(5);
      setTimeout(onComplete, 400);
    }, 3100);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete]);

  // Quick skip handler
  const handleSkip = () => {
    sessionStorage.setItem('whyg_entry_seen', 'true');
    setPhase(5);
    setTimeout(onComplete, 200);
  };

  return (
    <AnimatePresence>
      {phase < 5 && (
        <motion.div
          key="entry-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] bg-white dark:bg-[#080808] flex flex-col items-center justify-center cursor-pointer select-none"
          onClick={handleSkip}
        >
          {/* Center visual object & text */}
          <div className="relative flex flex-col items-center justify-center space-y-6">
            
            {/* The Dot & Particle Assembly */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <motion.div
                animate={{
                  scale: phase === 0 ? 1 : phase === 3 ? 1.4 : 1,
                  backgroundColor: phase >= 3 ? '#C89B3C' : '#0A0A0A'
                }}
                transition={{ duration: 0.3 }}
                className="w-3.5 h-3.5 rounded-full shadow-sm"
              />

              {/* Assembled pixels forming "?" when phase >= 3 */}
              {phase >= 3 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  {[
                    { x: -12, y: -20 },
                    { x: 0, y: -28 },
                    { x: 12, y: -20 },
                    { x: 10, y: -8 },
                    { x: 0, y: 4 },
                    { x: 0, y: 18 }, // Dot of ?
                  ].map((pos, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ x: 0, y: 0, opacity: 0 }}
                      animate={{ x: pos.x, y: pos.y, opacity: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 20,
                        delay: idx * 0.04
                      }}
                      className="absolute w-1.5 h-1.5 bg-[#C89B3C] rounded-xs"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Kinetic Minimal Text */}
            <div className="h-12 flex items-center justify-center text-center font-mono text-xs tracking-widest text-[#0A0A0A] dark:text-[#F5F3EE]">
              <AnimatePresence mode="wait">
                {phase === 1 && (
                  <motion.p
                    key="p1"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    Looking for something?
                  </motion.p>
                )}
                {phase === 2 && (
                  <motion.p
                    key="p2"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    Us too.
                  </motion.p>
                )}
                {phase >= 4 && (
                  <motion.p
                    key="p4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-2xl font-bold font-sans tracking-tight text-[#0A0A0A] dark:text-white"
                  >
                    WHY<span className="text-[#C89B3C]">?</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Subtle click to skip hint */}
          <div className="absolute bottom-8 text-[11px] font-mono text-gray-400 opacity-60">
            Click to enter
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
