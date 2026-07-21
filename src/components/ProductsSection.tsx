import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { VyatraVisualizer } from './VyatraVisualizer';

export const ProductsSection: React.FC = () => {
  const [product3Hovered, setProduct3Hovered] = useState(false);

  return (
    <section id="building" className="py-32 bg-white dark:bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-16">
        
        {/* Header Label & Headline */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-[#C89B3C] tracking-widest">
              03 /
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-[#6B6B68] dark:text-[#999995]">
              BUILDING
            </span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-[#0A0A0A] dark:text-white tracking-tight">
            SOME QUESTIONS <br />
            BECOME PRODUCTS.
          </h2>
        </div>

        {/* Product 001 - Vyatra */}
        <VyatraVisualizer />

        {/* Future Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Product 002 */}
          <motion.div
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-[#F7F7F5] dark:bg-[#111111] border border-[#E5E5E2] dark:border-[#292929] space-y-6"
          >
            <div className="flex items-center justify-between font-mono text-xs text-[#6B6B68]">
              <span>002</span>
              <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 uppercase">
                STATUS: IN CUBATION
              </span>
            </div>
            <h3 className="font-display font-extrabold text-5xl text-[#0A0A0A] dark:text-white">
              ???
            </h3>
            <p className="font-sans text-base text-[#6B6B68] dark:text-[#999995]">
              “Waiting for a better question.”
            </p>
          </motion.div>

          {/* Product 003 */}
          <motion.div
            onMouseEnter={() => setProduct3Hovered(true)}
            onMouseLeave={() => setProduct3Hovered(false)}
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-[#F7F7F5] dark:bg-[#111111] border border-[#E5E5E2] dark:border-[#292929] space-y-6 cursor-pointer"
          >
            <div className="flex items-center justify-between font-mono text-xs text-[#6B6B68]">
              <span>003</span>
              <span className="px-3 py-1 rounded-full bg-[#C89B3C]/10 text-[#C89B3C] font-semibold uppercase">
                EXPERIMENTAL
              </span>
            </div>
            <h3 className="font-display font-extrabold text-5xl text-[#0A0A0A] dark:text-white">
              ???
            </h3>
            <p className="font-sans text-base text-[#6B6B68] dark:text-[#999995] transition-colors">
              {product3Hovered
                ? '“Stupid ideas are underrated.”'
                : '“Probably something stupid.”'}
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
