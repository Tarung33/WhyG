import React, { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { useContextualEasterEggs } from './hooks/useContextualEasterEggs';
import { CustomCursor } from './components/CustomCursor';
import { ThemeTransitionOverlay } from './components/ThemeTransitionOverlay';
import { MinimalEntry } from './components/MinimalEntry';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FineMoment } from './components/FineMoment';
import { WhySection } from './components/WhySection';
import { WhatSection } from './components/WhatSection';
import { ProductsSection } from './components/ProductsSection';
import { StupidButton } from './components/StupidButton';
import { QuestionLab } from './components/QuestionLab';
import { QuestionArchive } from './components/QuestionArchive';
import { CompanySection } from './components/CompanySection';
import { JournalSection } from './components/JournalSection';
import { ExperimentSection } from './components/ExperimentSection';
import { ContactSection } from './components/ContactSection';
import { CareersSection } from './components/CareersSection';
import { Footer } from './components/Footer';
import { NotFoundModal } from './components/NotFoundModal';
import { INITIAL_QUESTIONS, QuestionItem } from './data/questions';

export function App() {
  const { theme, toggleTheme, isTransitioning, transitionOrigin } = useTheme();
  const {
    toastMessage,
    showGoldPixel,
    handleGoldPixelClick,
    handleLogoHoverLong
  } = useContextualEasterEggs();

  const [entryDone, setEntryDone] = useState(false);
  const [questions, setQuestions] = useState<QuestionItem[]>(INITIAL_QUESTIONS);
  const [is404Open, setIs404Open] = useState(false);

  const handleAddQuestion = (newQ: QuestionItem) => {
    setQuestions((prev) => [newQ, ...prev]);
  };

  const handleVoteQuestion = (id: string) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, votes: q.votes + 1 } : q))
    );
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#080808] text-[#0A0A0A] dark:text-[#F5F3EE] selection:bg-[#C89B3C] selection:text-white font-sans antialiased">
      
      {/* 1. Custom Interactive Dot Cursor */}
      <CustomCursor />

      {/* 2. Non-blocking Gold Expanding Aura Ripple Overlay */}
      <ThemeTransitionOverlay
        isTransitioning={isTransitioning}
        origin={transitionOrigin}
      />

      {/* 3. Minimal Entry Sequence Screen */}
      {!entryDone && (
        <MinimalEntry onComplete={() => setEntryDone(true)} />
      )}

      {/* Main Application Container */}
      {entryDone && (
        <>
          {/* Top Sticky Navigation Bar */}
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            onLogoHoverLong={handleLogoHoverLong}
            onOpenAskWhyModal={() => scrollToSection('questions')}
          />

          {/* Contextual Floating Toast Easter Egg */}
          {toastMessage && (
            <div className="fixed bottom-8 left-8 z-[999] px-4 py-2.5 rounded-full bg-[#0A0A0A] text-white dark:bg-white dark:text-black font-mono text-xs shadow-2xl animate-bounce">
              {toastMessage}
            </div>
          )}

          {/* Idle 20s Gold Pixel Easter Egg */}
          {showGoldPixel && (
            <button
              onClick={handleGoldPixelClick}
              data-cursor="WHY?"
              className="fixed top-1/3 right-4 z-[999] w-3 h-3 rounded-xs bg-[#C89B3C] shadow-lg shadow-[#C89B3C]/50 animate-pulse hover:scale-150 transition-transform"
            />
          )}

          {/* Core Page Content Sections */}
          <main>
            {/* Hero Section with 3D WhyG Identity Hybrid Model */}
            <Hero
              onSeeWhatWeAreQuestioning={() => scrollToSection('building')}
              onAskWhy={() => scrollToSection('questions')}
            />

            {/* First Crazy Moment (FINE -> FINE? -> REALLY?) */}
            <FineMoment />

            {/* 01 / WHY Philosophical Statement Section */}
            <WhySection />

            {/* 02 / WHAT WE DO */}
            <WhatSection />

            {/* 03 / BUILDING Products + Vyatra Spatial Route Visualizer */}
            <ProductsSection />

            {/* The Stupid Button Non-Destructive Grid Warper */}
            <StupidButton />

            {/* 04 / QUESTIONS Question Engine & Particle Archive */}
            <section id="questions" className="py-32 bg-white dark:bg-[#080808]">
              <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-16">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[#C89B3C] tracking-widest">
                    04 /
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#6B6B68] dark:text-[#999995]">
                    QUESTIONS
                  </span>
                </div>

                <QuestionLab onQuestionSubmitted={handleAddQuestion} />
                <QuestionArchive questions={questions} onVote={handleVoteQuestion} />
              </div>
            </section>

            {/* 05 / COMPANY Company Details, Philosophy Manifestos & G-Cycle */}
            <CompanySection />

            {/* 06 / THINKING Editorial Journal Article Reader */}
            <JournalSection />

            {/* Interactive Black Circle Experiment Section */}
            <ExperimentSection />

            {/* Contact Form Section */}
            <ContactSection />

            {/* Careers Section */}
            <CareersSection />
          </main>

          {/* Footer Section */}
          <Footer onOpen404={() => setIs404Open(true)} />

          {/* Satire 404 Modal */}
          <NotFoundModal
            isOpen={is404Open}
            onClose={() => setIs404Open(false)}
          />
        </>
      )}

    </div>
  );
}
export default App;
