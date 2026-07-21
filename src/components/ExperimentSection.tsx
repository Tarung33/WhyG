import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ExperimentSection: React.FC = () => {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);

  const choices = [
    { label: 'A circle.', type: 'sphere' },
    { label: 'A hole.', type: 'hole' },
    { label: 'A button.', type: 'button' },
    { label: 'A mistake.', type: 'glitch' },
    { label: 'Something else.', type: 'question' }
  ];

  return (
    <section className="py-32 bg-white dark:bg-[#080808] border-t border-[#E5E5E2] dark:border-[#292929]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 text-center space-y-12">
        
        <div className="space-y-3">
          <p className="font-mono text-xs text-[#C89B3C] uppercase tracking-widest font-bold">
            AN EXPERIMENT
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#0A0A0A] dark:text-white">
            What is this?
          </h2>
        </div>

        {/* Central Black Circle Visual Object */}
        <div className="relative h-64 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {selectedChoice === 'sphere' ? (
              <motion.div
                key="sphere"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1, rotateY: 360 }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-36 h-36 rounded-full bg-gradient-to-tr from-black via-gray-700 to-gray-200 shadow-2xl"
              />
            ) : selectedChoice === 'hole' ? (
              <motion.div
                key="hole"
                initial={{ scale: 1 }}
                animate={{ scale: 3.5, opacity: 0.2 }}
                transition={{ duration: 1 }}
                className="w-36 h-36 rounded-full bg-black dark:bg-white border-8 border-gray-400"
              />
            ) : selectedChoice === 'button' ? (
              <motion.div
                key="button"
                animate={{ scale: [1, 0.9, 1.1, 1] }}
                transition={{ duration: 0.4 }}
                className="w-36 h-36 rounded-full bg-[#C89B3C] text-white flex items-center justify-center font-mono font-bold text-xs uppercase shadow-xl"
              >
                CLICKED
              </motion.div>
            ) : selectedChoice === 'glitch' ? (
              <motion.div
                key="glitch"
                animate={{ x: [-10, 10, -5, 5, 0], skewX: [0, 20, -20, 0] }}
                transition={{ duration: 0.5 }}
                className="w-36 h-36 rounded-full bg-red-600 flex items-center justify-center font-mono text-white text-xs font-bold"
              >
                ERR_OBJECT
              </motion.div>
            ) : selectedChoice === 'question' ? (
              <motion.div
                key="question"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-36 h-36 rounded-full bg-[#0A0A0A] dark:bg-white flex items-center justify-center text-5xl font-extrabold text-[#C89B3C]"
              >
                ?
              </motion.div>
            ) : (
              <motion.div
                key="default"
                className="w-36 h-36 rounded-full bg-[#0A0A0A] dark:bg-white shadow-xl"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Choice Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 max-w-2xl mx-auto">
          {choices.map((c, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedChoice(c.type)}
              data-cursor="TRY"
              className={`px-5 py-2.5 rounded-full font-mono text-xs font-semibold uppercase tracking-wider transition-all border ${
                selectedChoice === c.type
                  ? 'bg-[#C89B3C] text-white border-[#C89B3C]'
                  : 'bg-[#F7F7F5] dark:bg-[#111111] border-[#E5E5E2] dark:border-[#292929] text-[#0A0A0A] dark:text-[#F5F3EE] hover:border-[#C89B3C]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Conclusion Response */}
        {selectedChoice && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2 pt-4"
          >
            <p className="font-sans text-xl font-bold text-[#C89B3C]">
              “Depends how you look at it.”
            </p>
            <p className="font-mono text-xs text-[#6B6B68]">
              Assumptions are expensive.
            </p>
          </motion.div>
        )}

      </div>
    </section>
  );
};
