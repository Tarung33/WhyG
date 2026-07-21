import React from 'react';
import { motion } from 'framer-motion';
import { GMeaningCycle } from './GMeaningCycle';

export const CompanySection: React.FC = () => {
  const manifesto = [
    'QUESTION EVERYTHING.',
    'ASSUME LESS.',
    'NOTICE MORE.',
    'SIMPLIFY HARDER.',
    'BUILD WHAT MATTERS.',
    'LEARN.',
    'QUESTION AGAIN.'
  ];

  return (
    <section id="company" className="py-32 bg-white dark:bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-20">
        
        {/* Label & Headline */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-[#C89B3C] tracking-widest">
              05 /
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-[#6B6B68] dark:text-[#999995]">
              COMPANY
            </span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-[#0A0A0A] dark:text-white tracking-tight">
            WHY WHYG?
          </h2>

          <p className="font-sans text-xl sm:text-2xl text-[#6B6B68] dark:text-[#999995] max-w-2xl font-normal leading-relaxed">
            “Almost everything interesting starts the same way. Someone looks at something everyone else accepts... and asks why.”
          </p>
        </div>

        {/* Creative Legal Identity Card */}
        <div className="rounded-3xl border border-[#E5E5E2] dark:border-[#292929] overflow-hidden bg-[#F7F7F5] dark:bg-[#111111] p-8 sm:p-12 relative overflow-hidden flex flex-col justify-between min-h-[200px]">
          <div className="absolute top-4 left-6 font-mono text-[9px] text-[#6B6B68] dark:text-[#999995] uppercase tracking-widest">
            OFFICIAL REGISTER
          </div>
          
          {/* Faded watermark logo background */}
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 text-[160px] font-extrabold font-display text-[#0A0A0A]/[0.02] dark:text-white/[0.01] pointer-events-none select-none">
            WHYG
          </div>

          <div className="space-y-4 pt-6">
            <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-[#0A0A0A] dark:text-white tracking-tight leading-none">
              WhyG Private Limited
            </h3>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C89B3C]/10 border border-[#C89B3C]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C89B3C] animate-ping" />
              <span className="font-mono text-[10px] text-[#C89B3C] font-bold uppercase tracking-widest">
                LEGAL ENTITY • INDIA
              </span>
            </div>
          </div>
        </div>

        {/* Dedicated Interactive "WHAT DOES THE G MEAN?" Section */}
        <GMeaningCycle />

        {/* Philosophy Scrolling Manifestos */}
        <div className="space-y-6 pt-8 border-t border-[#E5E5E2] dark:border-[#292929]">
          <p className="font-mono text-xs text-[#C89B3C] uppercase tracking-widest font-bold">
            THE WHYG MANIFESTO
          </p>

          <div className="space-y-3">
            {manifesto.map((line, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#0A0A0A] dark:text-white tracking-tight hover:text-[#C89B3C] transition-colors cursor-default"
              >
                {idx === 0 ? (
                  <span>
                    QUESTION <span className="text-[#C89B3C]">EVERYTHING.</span>
                  </span>
                ) : (
                  line
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
