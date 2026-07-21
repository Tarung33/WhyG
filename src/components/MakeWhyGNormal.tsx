import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, MessageSquare, CheckCircle, Sparkles } from 'lucide-react';

export const MakeWhyGNormal: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<number>(0);
  // Phase 0: Normal WhyG state
  // Phase 1: Showing cheesy corporate template site
  // Phase 2: "Absolutely not." + Gold mark cracking
  // Phase 3: Site shatters into fragments & returns "Better."

  const handleTrigger = () => {
    setIsActive(true);
    setPhase(1);

    // 2 seconds later -> "Absolutely not."
    setTimeout(() => {
      setPhase(2);
    }, 2200);

    // 3.5 seconds later -> crack & shatter back to pristine WhyG
    setTimeout(() => {
      setPhase(3);
      setTimeout(() => {
        setIsActive(false);
        setPhase(0);
      }, 800);
    }, 3800);
  };

  return (
    <div className="py-20 bg-white dark:bg-[#080808] border-t border-[#E5E5E2] dark:border-[#292929] flex flex-col items-center justify-center text-center px-6 relative">
      
      {/* Satire Trigger Button */}
      <div className="space-y-3">
        <p className="font-mono text-xs text-[#6B6B68] uppercase tracking-widest">
          Too weird?
        </p>
        <button
          onClick={handleTrigger}
          data-cursor="WHY?"
          className="px-6 py-3 rounded-full border border-blue-500/30 text-blue-600 dark:text-blue-400 font-sans font-semibold text-xs uppercase tracking-wider hover:bg-blue-500/10 transition-all"
        >
          MAKE WHYG NORMAL
        </button>
      </div>

      {/* Cheesy Generic Corporate SaaS Overlay */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-gradient-to-br from-blue-600 via-indigo-700 to-blue-900 text-white p-6 sm:p-12 overflow-y-auto flex flex-col items-center justify-center"
          >
            {phase === 1 && (
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="max-w-4xl w-full space-y-12 text-center"
              >
                {/* Fake Corporate Header */}
                <div className="flex items-center justify-between border-b border-white/20 pb-4">
                  <div className="flex items-center gap-2 text-xl font-bold font-sans tracking-wide">
                    <Sparkles className="w-6 h-6 text-cyan-300" />
                    <span>WhyG Global Enterprise Tech Solutions</span>
                  </div>
                  <button className="px-4 py-2 rounded-lg bg-cyan-400 text-blue-950 font-bold text-xs">
                    GET STARTED TODAY
                  </button>
                </div>

                {/* Fake Hero Banner */}
                <div className="space-y-6">
                  <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
                    Empowering Digital Transformation Through Innovative Next-Generation Solutions
                  </h1>
                  <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                    We leverage cutting-edge synergistic methodologies to maximize ROI and revolutionize global business ecosystems.
                  </p>
                </div>

                {/* 3 Boring Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
                  {['INNOVATE', 'TRANSFORM', 'EMPOWER'].map((word, idx) => (
                    <div key={idx} className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-3">
                      <CheckCircle className="w-8 h-8 text-cyan-300" />
                      <h3 className="text-xl font-bold">{word}</h3>
                      <p className="text-xs text-blue-100">
                        Optimizing enterprise workflow paradigms for scalable strategic growth.
                      </p>
                    </div>
                  ))}
                </div>

                {/* Fake Testimonial */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 italic text-sm text-blue-200">
                  “WhyG transformed our digital journey and unlocked unprecedented synergy across all operational matrices.”
                </div>

                {/* Fake Chatbot Bubble */}
                <div className="fixed bottom-6 right-6 p-4 rounded-full bg-cyan-400 text-blue-950 shadow-2xl flex items-center gap-2 font-bold text-xs">
                  <Bot className="w-5 h-5" />
                  <span>How can I assist your transformation today?</span>
                </div>
              </motion.div>
            )}

            {/* Phase 2: Gold Mark Shatter Reaction */}
            {(phase === 2 || phase === 3) && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center space-y-6"
              >
                <div className="text-7xl sm:text-9xl font-extrabold text-[#C89B3C] font-display animate-bounce">
                  ?
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-sans tracking-tight">
                  {phase === 2 ? 'Absolutely not.' : 'Better.'}
                </h2>
              </motion.div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
