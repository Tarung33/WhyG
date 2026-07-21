import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Clock, Calendar } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/journal';

export const JournalSection: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  return (
    <section id="journal" className="py-32 bg-[#F7F7F5] dark:bg-[#111111] border-t border-[#E5E5E2] dark:border-[#292929]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-16">
        
        {/* Header Label & Headline */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-[#C89B3C] tracking-widest">
              06 /
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-[#6B6B68] dark:text-[#999995]">
              THINKING
            </span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-[#0A0A0A] dark:text-white tracking-tight">
            JOURNAL
          </h2>
        </div>

        {/* Editorial Articles List */}
        <div className="divide-y divide-[#E5E5E2] dark:divide-[#292929] border-t border-b border-[#E5E5E2] dark:border-[#292929]">
          {JOURNAL_ARTICLES.map((article) => (
            <motion.div
              key={article.id}
              onClick={() => setActiveArticle(article)}
              whileHover={{ x: 6 }}
              data-cursor="READ"
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center cursor-pointer group hover:bg-white dark:hover:bg-[#171717] px-4 rounded-xl transition-all"
            >
              <div className="md:col-span-2 font-mono text-sm font-bold text-[#C89B3C]">
                {article.number}
              </div>

              <div className="md:col-span-7 space-y-1">
                <h3 className="font-display font-bold text-2xl text-[#0A0A0A] dark:text-white group-hover:text-[#C89B3C] transition-colors">
                  {article.title}
                </h3>
                <p className="font-sans text-sm text-[#6B6B68] dark:text-[#999995]">
                  {article.excerpt}
                </p>
              </div>

              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-6 text-xs font-mono text-[#6B6B68]">
                <span>{article.date}</span>
                <div className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center group-hover:border-[#C89B3C] group-hover:bg-[#C89B3C] group-hover:text-white transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Full Drawer Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white dark:bg-[#080808] h-full overflow-y-auto p-8 sm:p-12 space-y-8 shadow-2xl relative border-l border-[#E5E5E2] dark:border-[#292929]"
            >
              <button
                onClick={() => setActiveArticle(null)}
                className="p-2 rounded-full border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-4 text-xs font-mono text-[#C89B3C]">
                  <span>ARTICLE {activeArticle.number}</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{activeArticle.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{activeArticle.readTime}</span>
                  </div>
                </div>

                <h2 className="font-display font-extrabold text-4xl text-[#0A0A0A] dark:text-white">
                  {activeArticle.title}
                </h2>
              </div>

              <div className="prose dark:prose-invert max-w-none font-sans text-base leading-relaxed text-[#0A0A0A] dark:text-[#F5F3EE] space-y-6 pt-4 border-t border-[#E5E5E2] dark:border-[#292929]">
                {activeArticle.content.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph.trim()}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
