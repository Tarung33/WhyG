import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { WhyGObject3D } from './canvas/WhyGObject3D';

interface Props {
  onSeeWhatWeAreQuestioning: () => void;
  onAskWhy: () => void;
}

export const Hero: React.FC<Props> = ({ onSeeWhatWeAreQuestioning, onAskWhy }) => {
  return (
    <section className="relative min-h-[90vh] pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 whyg-grid-bg opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Editorial Typography Column */}
        <div className="lg:col-span-7 space-y-8">
          


          {/* Main Giant Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-1"
          >
            <h1 className="font-display font-extrabold text-5xl sm:text-7xl xl:text-8xl tracking-tight leading-[0.92] text-[#0A0A0A] dark:text-[#F5F3EE]">
              QUESTION <br />
              <span className="text-[#0A0A0A] dark:text-white">EVERYTHING</span>
              <span className="text-[#C89B3C]">.</span>
            </h1>
          </motion.div>

          {/* Subtitle statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl font-sans text-[#6B6B68] dark:text-[#999995] max-w-xl font-normal leading-relaxed"
          >
            We question what exists. <br className="hidden sm:inline" />
            Then build what should.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              onClick={onSeeWhatWeAreQuestioning}
              data-cursor="ENTER"
              className="px-7 py-4 rounded-full bg-[#0A0A0A] dark:bg-white text-white dark:text-black font-sans font-semibold text-sm tracking-wide hover:bg-[#171717] dark:hover:bg-[#F5F3EE] transition-all flex items-center gap-3 group shadow-md"
            >
              <span>See what we're questioning</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onAskWhy}
              data-cursor="WHY?"
              className="px-6 py-4 rounded-full border border-[#0A0A0A]/20 dark:border-white/20 hover:border-[#C89B3C] dark:hover:border-[#D6A93B] text-[#0A0A0A] dark:text-[#F5F3EE] font-sans font-medium text-sm transition-all flex items-center gap-2"
            >
              <HelpCircle className="w-4 h-4 text-[#C89B3C]" />
              <span>Ask Why</span>
            </button>
          </motion.div>

          {/* Core premise tag */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="pt-6 border-t border-[#E5E5E2] dark:border-[#292929] max-w-md"
          >
            <p className="font-mono text-xs text-[#6B6B68] dark:text-[#999995] uppercase tracking-wider">
              "We follow problems, not industries."
            </p>
          </motion.div>

        </div>

        {/* Right 3D Visual Hybrid Column */}
        <div className="lg:col-span-5 relative h-[380px] sm:h-[480px] w-full flex items-center justify-center">
          <div className="absolute inset-0 bg-radial from-[#C89B3C]/10 via-transparent to-transparent rounded-full filter blur-3xl pointer-events-none" />
          <WhyGObject3D />
        </div>

      </div>
    </section>
  );
};
