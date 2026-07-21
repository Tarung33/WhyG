import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, ArrowRight } from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';

interface Props {
  theme: ThemeMode;
  onToggleTheme: (e: React.MouseEvent) => void;
  onLogoHoverLong?: () => void;
  onOpenAskWhyModal?: () => void;
}

export const Navbar: React.FC<Props> = ({
  theme,
  onToggleTheme,
  onLogoHoverLong,
  onOpenAskWhyModal
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [logoTimer, setLogoTimer] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoMouseEnter = () => {
    const timer = setTimeout(() => {
      onLogoHoverLong?.();
    }, 2500);
    setLogoTimer(timer);
  };

  const handleLogoMouseLeave = () => {
    if (logoTimer) clearTimeout(logoTimer);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3.5 glass-nav bg-white/80 dark:bg-[#080808]/80 border-b border-[#E5E5E2] dark:border-[#292929]'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a
          href="#"
          onMouseEnter={handleLogoMouseEnter}
          onMouseLeave={handleLogoMouseLeave}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <img
            src="/Logo.png"
            alt="WhyG"
            className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-sans font-extrabold text-3xl tracking-tight text-[#0A0A0A] dark:text-[#F5F3EE]">
            WhyG<span className="text-[#C89B3C] font-mono font-bold">.</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 font-sans text-sm font-medium text-[#6B6B68] dark:text-[#999995]">
          
          {/* Products */}
          <button
            onClick={() => scrollToSection('building')}
            onMouseEnter={() => setHoveredLink('Products')}
            onMouseLeave={() => setHoveredLink(null)}
            className="hover:text-[#0A0A0A] dark:hover:text-[#F5F3EE] transition-colors relative py-1"
          >
            {hoveredLink === 'Products' ? (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                Products<span className="text-[#C89B3C]">?</span>
              </motion.span>
            ) : (
              'Products'
            )}
          </button>

          {/* Questions */}
          <button
            onClick={() => scrollToSection('questions')}
            className="hover:text-[#0A0A0A] dark:hover:text-[#F5F3EE] transition-colors py-1"
          >
            Questions
          </button>

          {/* Journal */}
          <button
            onClick={() => scrollToSection('journal')}
            className="hover:text-[#0A0A0A] dark:hover:text-[#F5F3EE] transition-colors py-1"
          >
            Journal
          </button>

          {/* Company */}
          <button
            onClick={() => scrollToSection('company')}
            onMouseEnter={() => setHoveredLink('Company')}
            onMouseLeave={() => setHoveredLink(null)}
            className="hover:text-[#0A0A0A] dark:hover:text-[#F5F3EE] transition-colors relative py-1"
          >
            {hoveredLink === 'Company' ? (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                Company<span className="text-[#C89B3C]">?</span>
              </motion.span>
            ) : (
              'Company'
            )}
          </button>
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-4">
          
          {/* Ask Why → CTA */}
          <button
            onClick={() => {
              if (onOpenAskWhyModal) onOpenAskWhyModal();
              else scrollToSection('questions');
            }}
            data-cursor="WHY?"
            className="group relative hidden sm:flex items-center gap-2 px-4 py-2 rounded-full border border-[#0A0A0A]/20 dark:border-white/20 text-xs font-semibold tracking-wide uppercase text-[#0A0A0A] dark:text-[#F5F3EE] hover:border-[#C89B3C] hover:text-[#C89B3C] dark:hover:border-[#D6A93B] dark:hover:text-[#D6A93B] transition-all"
          >
            {/* Tiny gold dot that moves towards arrow on hover */}
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[#C89B3C]"
              animate={hoveredLink === 'AskWhy' ? { x: 4 } : { x: 0 }}
            />
            <span>Ask Why</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-full border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 text-[#0A0A0A] dark:text-[#F5F3EE] transition-colors"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-[#0A0A0A]" />
            ) : (
              <Sun className="w-4 h-4 text-[#D6A93B]" />
            )}
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#0A0A0A] dark:text-[#F5F3EE]"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`h-0.5 w-full bg-current transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`h-0.5 w-full bg-current transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-full bg-current transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white dark:bg-[#080808] border-b border-[#E5E5E2] dark:border-[#292929] px-6 py-6 space-y-4"
        >
          <button
            onClick={() => scrollToSection('building')}
            className="block w-full text-left font-sans text-lg font-medium text-[#0A0A0A] dark:text-white"
          >
            Products
          </button>
          <button
            onClick={() => scrollToSection('questions')}
            className="block w-full text-left font-sans text-lg font-medium text-[#0A0A0A] dark:text-white"
          >
            Questions
          </button>
          <button
            onClick={() => scrollToSection('journal')}
            className="block w-full text-left font-sans text-lg font-medium text-[#0A0A0A] dark:text-white"
          >
            Journal
          </button>
          <button
            onClick={() => scrollToSection('company')}
            className="block w-full text-left font-sans text-lg font-medium text-[#0A0A0A] dark:text-white"
          >
            Company
          </button>
          <button
            onClick={() => scrollToSection('questions')}
            className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-full bg-[#0A0A0A] text-white dark:bg-white dark:text-black font-semibold text-sm"
          >
            Ask Why →
          </button>
        </motion.div>
      )}
    </header>
  );
};
