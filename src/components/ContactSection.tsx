import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ContactSection: React.FC = () => {
  const [selectedContext, setSelectedContext] = useState('A PROBLEM');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentState, setSentState] = useState<'idle' | 'falling' | 'received'>('idle');

  const contexts = [
    'A PROBLEM',
    'AN IDEA',
    'A PARTNERSHIP',
    'A CAREER',
    'SOMETHING WEIRD',
    'JUST HELLO'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;

    setSentState('falling');
    setTimeout(() => {
      setSentState('received');
      setEmail('');
      setMessage('');
    }, 1200);
  };

  return (
    <section id="contact" className="py-32 bg-[#F7F7F5] dark:bg-[#111111] border-t border-[#E5E5E2] dark:border-[#292929]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-16">
        
        <div className="space-y-4">
          <p className="font-mono text-xs text-[#C89B3C] uppercase tracking-widest font-bold">
            CONTACT
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-[#0A0A0A] dark:text-white tracking-tight">
            GOT SOMETHING <br />
            WE SHOULD QUESTION?
          </h2>
        </div>

        {/* Context Selector Pills */}
        <div className="flex flex-wrap items-center gap-3">
          {contexts.map((ctx) => (
            <button
              key={ctx}
              onClick={() => setSelectedContext(ctx)}
              className={`px-5 py-2.5 rounded-full font-mono text-xs font-semibold uppercase tracking-wider transition-all border ${
                selectedContext === ctx
                  ? 'bg-[#0A0A0A] dark:bg-white text-white dark:text-black border-transparent'
                  : 'bg-white dark:bg-[#171717] border-[#E5E5E2] dark:border-[#292929] text-[#6B6B68] hover:border-[#C89B3C]'
              }`}
            >
              {ctx}
            </button>
          ))}
        </div>

        {/* Form Container */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#080808] border border-[#E5E5E2] dark:border-[#292929] max-w-3xl relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {sentState === 'idle' && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="font-mono text-xs text-[#6B6B68] uppercase">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full p-4 rounded-xl bg-[#F7F7F5] dark:bg-[#171717] border border-[#E5E5E2] dark:border-[#292929] font-sans text-base text-[#0A0A0A] dark:text-white focus:outline-none focus:border-[#C89B3C]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-xs text-[#6B6B68] uppercase">
                    {selectedContext} Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`Tell us about ${selectedContext.toLowerCase()}...`}
                    className="w-full p-4 rounded-xl bg-[#F7F7F5] dark:bg-[#171717] border border-[#E5E5E2] dark:border-[#292929] font-sans text-base text-[#0A0A0A] dark:text-white focus:outline-none focus:border-[#C89B3C]"
                  />
                </div>

                <button
                  type="submit"
                  data-cursor="WHY?"
                  className="px-8 py-4 rounded-full bg-[#0A0A0A] dark:bg-white text-white dark:text-black font-sans font-bold text-xs uppercase tracking-widest hover:bg-[#C89B3C] dark:hover:bg-[#C89B3C] hover:text-white transition-all shadow-md"
                >
                  SEND →
                </button>
              </form>
            )}

            {sentState === 'falling' && (
              <motion.div
                key="falling"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-64 flex flex-col items-center justify-center space-y-4"
              >
                <motion.div
                  animate={{ y: [0, 160], opacity: [1, 0] }}
                  transition={{ duration: 1 }}
                  className="w-6 h-6 rounded-full bg-[#0A0A0A] dark:bg-white"
                />
              </motion.div>
            )}

            {sentState === 'received' && (
              <motion.div
                key="received"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="h-64 flex flex-col items-center justify-center space-y-4 text-center"
              >
                <div className="w-4 h-4 rounded-full bg-[#C89B3C] animate-ping" />
                <h3 className="font-display font-extrabold text-3xl text-[#0A0A0A] dark:text-white">
                  Received.
                </h3>
                <p className="font-sans text-sm text-[#6B6B68]">
                  We will question this soon.
                </p>
                <button
                  onClick={() => setSentState('idle')}
                  className="mt-4 px-4 py-2 rounded-full border border-black/10 dark:border-white/10 font-mono text-xs"
                >
                  Send another
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};
