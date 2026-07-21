import React from 'react';

export const CareersSection: React.FC = () => {
  return (
    <section className="py-24 bg-white dark:bg-[#080808] border-t border-[#E5E5E2] dark:border-[#292929]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-8">
        
        <div className="space-y-4">
          <p className="font-mono text-xs text-[#C89B3C] uppercase tracking-widest font-bold">
            CAREERS
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#0A0A0A] dark:text-white tracking-tight">
            WE LIKE PEOPLE <br />
            WHO ASK ANNOYINGLY <br />
            GOOD QUESTIONS.
          </h2>
        </div>

        <div className="p-8 rounded-3xl bg-[#F7F7F5] dark:bg-[#111111] border border-[#E5E5E2] dark:border-[#292929] max-w-xl space-y-4">
          <p className="font-sans text-base text-[#6B6B68] dark:text-[#999995]">
            “Nothing open right now. That hasn’t stopped interesting people before.”
          </p>
          <a
            href="#contact"
            className="inline-block px-6 py-3 rounded-full bg-[#0A0A0A] dark:bg-white text-white dark:text-black font-sans font-semibold text-xs uppercase tracking-wider hover:bg-[#C89B3C] dark:hover:bg-[#C89B3C] transition-all"
          >
            Say hello →
          </a>
        </div>

      </div>
    </section>
  );
};
