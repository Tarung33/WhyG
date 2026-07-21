import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const NotFoundModal: React.FC<Props> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#080808] border border-[#E5E5E2] dark:border-[#292929] rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center space-y-6 shadow-2xl relative"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-[#6B6B68]"
            >
              <X className="w-5 h-5" />
            </button>

            <h1 className="font-display font-extrabold text-7xl text-[#0A0A0A] dark:text-white">
              404.
            </h1>

            <h3 className="font-display font-bold text-2xl text-[#C89B3C]">
              “Why 404?”
            </h3>

            <p className="font-sans text-sm text-[#6B6B68] dark:text-[#999995]">
              Everyone uses it. We didn’t question it in time.
            </p>

            <button
              onClick={onClose}
              className="px-6 py-3.5 rounded-full bg-[#0A0A0A] dark:bg-white text-white dark:text-black font-sans font-bold text-xs uppercase tracking-wider hover:bg-[#C89B3C] dark:hover:bg-[#C89B3C] transition-all inline-flex items-center gap-2"
            >
              <span>GO SOMEWHERE REAL</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
