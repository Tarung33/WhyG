import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const WhatSection: React.FC = () => {
  const [problemWordIndex, setProblemWordIndex] = useState(0);
  const problemCycle = [
    'PROBLEMS.',
    'questions.',
    'frustrations.',
    'wasted time.',
    'stupid little things.',
    'PROBLEMS.'
  ];

  const handleProblemHover = () => {
    setProblemWordIndex((prev) => (prev + 1) % problemCycle.length);
  };

  const categories = [
    { label: 'SOFTWARE?', subtitle: 'if needed.' },
    { label: 'AI?', subtitle: 'when useful.' },
    { label: 'HARDWARE?', subtitle: 'why not.' },
    { label: 'EDUCATION?', subtitle: 'already questioning it.' },
    { label: 'SOMETHING WITHOUT A CATEGORY?', subtitle: 'interesting.' }
  ];

  return (
    <section id="what" className="py-32 bg-white dark:bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-sm font-bold text-[#C89B3C] tracking-widest">
            02 /
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#6B6B68] dark:text-[#999995]">
            WHAT
          </span>
        </div>

        {/* Headline */}
        <div className="space-y-4">
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl text-[#0A0A0A] dark:text-white tracking-tight">
            WHAT DOES <br />
            WHYG DO?
          </h2>
          <p className="font-sans text-xl sm:text-2xl text-[#6B6B68] dark:text-[#999995] max-w-xl">
            “Depends what shouldn’t be this difficult.”
          </p>
        </div>

        {/* Typographic List */}
        <div className="mt-16 border-t border-[#E5E5E2] dark:border-[#292929] divide-y divide-[#E5E5E2] dark:divide-[#292929]">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group hover:bg-[#F7F7F5] dark:hover:bg-[#111111] px-4 rounded-xl transition-colors cursor-default"
            >
              <h3 className="font-sans font-bold text-2xl sm:text-3xl text-[#0A0A0A] dark:text-[#F5F3EE] group-hover:text-[#C89B3C] transition-colors">
                {cat.label}
              </h3>
              <span className="font-mono text-sm text-[#6B6B68] dark:text-[#999995]">
                {cat.subtitle}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Statement with Word Strike-through Interaction */}
        <div className="mt-28 py-16 px-8 rounded-3xl bg-[#0A0A0A] text-white dark:bg-[#111111] dark:border dark:border-[#292929] text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#C89B3C] mb-6 font-bold">
            CORE CREED
          </p>
          <h3 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight">
            WE DON'T FOLLOW <br className="hidden sm:inline" />
            INDUSTRIES. <br />
            WE FOLLOW{' '}
            <span
              onMouseEnter={handleProblemHover}
              data-cursor="WHY?"
              className="relative inline-block cursor-pointer text-[#C89B3C] border-b-2 border-[#C89B3C]"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={problemWordIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="inline-block"
                >
                  {problemCycle[problemWordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h3>
        </div>

      </div>
    </section>
  );
};
