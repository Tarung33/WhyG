import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QuestionItem } from '../data/questions';

interface Props {
  onQuestionSubmitted: (q: QuestionItem) => void;
}

export const QuestionLab: React.FC<Props> = ({ onQuestionSubmitted }) => {
  const [promptIndex, setPromptIndex] = useState(0);
  const prompts = [
    'Why does',
    'Why can’t',
    'Why do we still',
    'Why hasn’t anyone'
  ];

  const [inputVal, setInputVal] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % prompts.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const fullQuestion = `${prompts[promptIndex]} ${inputVal.trim()}`;
    const newQ: QuestionItem = {
      id: `q-user-${Date.now()}`,
      question: fullQuestion,
      category: 'daily',
      isWhyGExploring: true,
      votes: 1,
      author: 'Visitor Question'
    };

    onQuestionSubmitted(newQ);
    setInputVal('');
    setSubmittedMsg('Good question. Now we can’t unsee it.');

    setTimeout(() => {
      setSubmittedMsg(null);
    }, 4000);
  };

  // Words floating behind input while typing
  const words = inputVal.split(' ').filter(Boolean);

  return (
    <div className="p-8 sm:p-12 rounded-3xl bg-[#F7F7F5] dark:bg-[#111111] border border-[#E5E5E2] dark:border-[#292929] relative overflow-hidden">
      
      {/* Floating words behind input */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10 flex flex-wrap gap-4 p-8">
        {words.map((w, idx) => (
          <motion.span
            key={idx}
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="font-mono text-2xl text-[#C89B3C] font-bold"
          >
            {w}
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 max-w-3xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-[#6B6B68] dark:text-[#999995]">
          THE INTERNET HAS ENOUGH ANSWERS.
        </p>

        <h3 className="font-display font-extrabold text-3xl sm:text-5xl text-[#0A0A0A] dark:text-white tracking-tight">
          GIVE US A QUESTION.
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 border-b-2 border-[#0A0A0A] dark:border-white pb-3">
            
            {/* Dynamic prompt cycle */}
            <span className="font-display font-bold text-xl sm:text-2xl text-[#C89B3C] whitespace-nowrap min-w-[140px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={promptIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                >
                  {prompts[promptIndex]}
                </motion.span>
              </AnimatePresence>
            </span>

            {/* Input field */}
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="..."
              className="w-full bg-transparent font-sans text-xl sm:text-2xl text-[#0A0A0A] dark:text-white placeholder-gray-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between">
            <button
              type="submit"
              data-cursor="WHY?"
              className="px-7 py-3.5 rounded-full bg-[#0A0A0A] dark:bg-white text-white dark:text-black font-sans font-semibold text-xs uppercase tracking-wider hover:bg-[#C89B3C] dark:hover:bg-[#C89B3C] hover:text-white transition-all shadow-md"
            >
              SUBMIT QUESTION →
            </button>

            {submittedMsg && (
              <motion.p
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-mono text-xs text-[#C89B3C] font-semibold"
              >
                {submittedMsg}
              </motion.p>
            )}
          </div>
        </form>
      </div>

    </div>
  );
};
