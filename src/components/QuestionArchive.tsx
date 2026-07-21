import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThumbsUp, Sparkles, X } from 'lucide-react';
import { QuestionItem } from '../data/questions';

interface Props {
  questions: QuestionItem[];
  onVote: (id: string) => void;
}

export const QuestionArchive: React.FC<Props> = ({ questions, onVote }) => {
  const [selectedQuestion, setSelectedQuestion] = useState<QuestionItem | null>(null);

  return (
    <div className="space-y-8">
      
      {/* Archive Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-2xl text-[#0A0A0A] dark:text-white">
            THE QUESTION ARCHIVE
          </h3>
          <p className="font-sans text-sm text-[#6B6B68] dark:text-[#999995]">
            Gold nodes represent questions WhyG is currently exploring.
          </p>
        </div>
      </div>

      {/* Interactive Node Field Canvas Grid */}
      <div className="min-h-[300px] p-8 rounded-3xl bg-white dark:bg-[#080808] border border-[#E5E5E2] dark:border-[#292929] relative flex flex-wrap items-center justify-center gap-6">
        {questions.map((q) => (
          <motion.button
            key={q.id}
            onClick={() => setSelectedQuestion(q)}
            whileHover={{ scale: 1.2, y: -4 }}
            whileTap={{ scale: 0.9 }}
            data-cursor="?"
            className={`relative p-3.5 rounded-2xl transition-all duration-200 group flex items-center gap-2 ${
              q.isWhyGExploring
                ? 'bg-[#C89B3C] text-white shadow-lg shadow-[#C89B3C]/20 border border-[#E2BD67]'
                : 'bg-[#F7F7F5] dark:bg-[#171717] border border-[#E5E5E2] dark:border-[#292929] text-[#0A0A0A] dark:text-[#F5F3EE] hover:border-[#C89B3C]'
            }`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                q.isWhyGExploring ? 'bg-white animate-ping' : 'bg-[#6B6B68]'
              }`}
            />
            <span className="font-mono text-xs font-semibold max-w-[140px] truncate">
              {q.question}
            </span>

            {/* Hover tooltip label */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-30 w-56 p-3 rounded-xl bg-[#0A0A0A] text-white text-xs font-sans shadow-xl pointer-events-none text-center">
              "{q.question}"
            </div>
          </motion.button>
        ))}
      </div>

      {/* Question Detail Drawer / Modal */}
      <AnimatePresence>
        {selectedQuestion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedQuestion(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#111111] border border-[#E5E5E2] dark:border-[#292929] rounded-3xl p-8 max-w-lg w-full space-y-6 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedQuestion(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-[#6B6B68]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C89B3C]/10 text-[#C89B3C]">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  {selectedQuestion.isWhyGExploring ? 'WHYG EXPLORING' : 'COMMUNITY QUESTION'}
                </span>
              </div>

              <h4 className="font-display font-bold text-2xl text-[#0A0A0A] dark:text-white leading-snug">
                “{selectedQuestion.question}”
              </h4>

              <div className="flex items-center justify-between text-xs font-mono text-[#6B6B68] pt-2 border-t border-[#E5E5E2] dark:border-[#292929]">
                <span>Author: {selectedQuestion.author || 'Anonymous'}</span>
                <span>{selectedQuestion.votes} Votes</span>
              </div>

              {/* Unique Button: GOOD QUESTION ↑ */}
              <button
                onClick={() => {
                  onVote(selectedQuestion.id);
                  setSelectedQuestion({
                    ...selectedQuestion,
                    votes: selectedQuestion.votes + 1
                  });
                }}
                className="w-full py-4 rounded-2xl bg-[#C89B3C] text-white font-sans font-bold text-sm tracking-wide hover:bg-[#927029] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#C89B3C]/20"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>GOOD QUESTION ↑</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
