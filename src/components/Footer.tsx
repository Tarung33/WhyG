import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onOpen404: () => void;
}

export const Footer: React.FC<Props> = ({ onOpen404 }) => {
  const [endStage, setEndStage] = useState<number>(0);
  // Stage 0: THAT'S ALL.
  // Stage 1: THAT'S ALL?
  // Stage 2: Probably.

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.innerHeight + window.scrollY;
      const threshold = document.documentElement.offsetHeight - 120;

      if (scrollPosition >= threshold) {
        if (endStage === 0) setEndStage(1);
        if (scrollPosition >= document.documentElement.offsetHeight - 20) {
          setEndStage(2);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [endStage]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] text-white pt-24 pb-16 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-16">
        
        {/* Brand & Tagline Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img src="/Logo.png" alt="WhyG" className="h-24 w-auto invert" />
              <h2 className="font-display font-extrabold text-6xl sm:text-8xl tracking-tight text-white">
                WhyG<span className="text-[#C89B3C]">.</span>
              </h2>
            </div>
            <p className="font-sans text-xl text-[#999995] font-light">
              Question Everything.
            </p>
          </div>

          <div className="font-mono text-xs text-[#999995] space-y-1">
            <p className="font-bold text-white uppercase">WhyG Private Limited</p>
            <p>India • Global Operations</p>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 font-sans text-sm text-[#999995]">
          
          {/* Column 1: Navigation */}
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase text-white font-bold tracking-widest">
              NAVIGATION
            </p>
            <ul className="space-y-2">
              <li><a href="#building" className="hover:text-white transition-colors">Products (Vyatra 001)</a></li>
              <li><a href="#questions" className="hover:text-white transition-colors">Question Engine</a></li>
              <li><a href="#company" className="hover:text-white transition-colors">Company & Manifesto</a></li>
              <li><a href="#journal" className="hover:text-white transition-colors">Journal</a></li>
            </ul>
          </div>

          {/* Column 2: Legal */}
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase text-white font-bold tracking-widest">
              LEGAL
            </p>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><button onClick={onOpen404} className="hover:text-[#C89B3C] text-xs font-mono transition-colors">Test 404?</button></li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase text-white font-bold tracking-widest">
              CONNECT
            </p>
            <ul className="space-y-2">
              <li><a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">X (Twitter)</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a></li>
            </ul>
          </div>

          {/* Column 4: Philosophy statement */}
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase text-white font-bold tracking-widest">
              PHILOSOPHY
            </p>
            <p className="text-xs text-[#999995] leading-relaxed">
              We follow problems, not industries. Built to interrogate what exists and invent what should.
            </p>
          </div>

        </div>

        {/* Footer End Sequence Text */}
        <div className="pt-12 text-center space-y-4">
          <motion.h4
            key={endStage}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight"
          >
            {endStage === 0 && "THAT'S ALL."}
            {endStage === 1 && "THAT'S ALL?"}
            {endStage === 2 && "Probably."}
          </motion.h4>

          {/* Absolute bottom gold dot */}
          <div className="pt-8 flex flex-col items-center justify-center space-y-2">
            <button
              onClick={scrollToTop}
              data-cursor="WHY?"
              className="group flex flex-col items-center space-y-2"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#C89B3C] group-hover:scale-150 transition-transform shadow-md shadow-[#C89B3C]/50" />
              <span className="font-mono text-[10px] text-[#999995] opacity-0 group-hover:opacity-100 transition-opacity">
                Why are you still here? (Scroll to top)
              </span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
