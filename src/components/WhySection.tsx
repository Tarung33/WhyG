import React from 'react';
import { motion } from 'framer-motion';

export const WhySection: React.FC = () => {
  const questionsList = [
    'Why does this take so long?',
    'Why is this so complicated?',
    'Why do we still do this?',
    'Why doesn’t this exist?',
    'Why has everyone accepted this?'
  ];

  return (
    <section id="why" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-16">
          <span className="font-mono text-sm font-bold text-[#C89B3C] tracking-widest">
            01 /
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#6B6B68] dark:text-[#999995]">
            WHY
          </span>
        </div>

        {/* Statement 1 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl text-[#6B6B68] dark:text-[#999995] tracking-tight max-w-4xl">
            MOST PEOPLE SEE <br />
            <span className="text-[#0A0A0A] dark:text-[#F5F3EE]">HOW THINGS ARE.</span>
          </h2>
        </motion.div>

        {/* Enormous WHY declaration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9 }}
          className="py-12 relative"
        >
          <p className="font-sans text-xl sm:text-2xl text-[#6B6B68] dark:text-[#999995] font-mono uppercase tracking-widest mb-4">
            WE ASK
          </p>

          <div className="relative inline-block leading-none">
            <h3 className="font-display font-extrabold text-[120px] sm:text-[180px] md:text-[240px] lg:text-[320px] text-[#0A0A0A] dark:text-white tracking-tighter leading-none select-none">
              WHY<span className="text-[#C89B3C]">?</span>
            </h3>
            
            {/* Tiny gold dot accent */}
            <span className="absolute -top-4 right-0 w-4 h-4 rounded-full bg-[#C89B3C] animate-ping" />
          </div>
        </motion.div>

        {/* The 5 Philosophical Questions */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#E5E5E2] dark:border-[#292929] pt-16">
          <div className="space-y-6">
            {questionsList.map((q, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex items-start gap-4 group"
              >
                <span className="font-mono text-xs text-[#C89B3C] pt-1">0{idx + 1}</span>
                <p className="font-sans text-xl sm:text-2xl font-medium text-[#0A0A0A] dark:text-[#F5F3EE] group-hover:text-[#C89B3C] transition-colors">
                  {q}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Conclusion */}
          <div className="flex flex-col justify-end space-y-4 pt-10 md:pt-0">
            <div className="w-12 h-0.5 bg-[#C89B3C]" />
            <h4 className="font-display font-bold text-2xl sm:text-4xl text-[#0A0A0A] dark:text-white tracking-tight">
              “Good questions have consequences.”
            </h4>
            <p className="font-sans text-[#6B6B68] dark:text-[#999995] text-base">
              They force assumptions to defend themselves. When they can't, a new product is born.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
