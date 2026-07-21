import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PedestalCube3D } from './canvas/PedestalCube3D';

export const NormalCubePedestal: React.FC = () => {
  const [statusText, setStatusText] = useState<string>("Please don't touch.");
  const [isCracked, setIsCracked] = useState(false);

  const handleCrack = () => {
    setIsCracked(true);
    setStatusText("Exactly.");
    setTimeout(() => {
      setIsCracked(false);
      setStatusText("Please don't touch.");
    }, 3500);
  };

  return (
    <div className="my-16 p-8 rounded-3xl bg-[#F7F7F5] dark:bg-[#111111] border border-[#E5E5E2] dark:border-[#292929] relative overflow-hidden flex flex-col items-center justify-center text-center">
      
      {/* Header Label */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-black/10 dark:border-white/10 mb-4">
        <span className="w-2 h-2 rounded-full bg-[#6B6B68]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[#0A0A0A] dark:text-white font-bold">
          NORMAL
        </span>
      </div>

      {/* Instruction hint */}
      <motion.p
        key={statusText}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className={`font-mono text-sm tracking-wide ${
          isCracked ? 'text-[#C89B3C] font-bold text-lg' : 'text-[#6B6B68] dark:text-[#999995]'
        }`}
      >
        “{statusText}”
      </motion.p>

      {/* 3D Canvas Pedestal */}
      <PedestalCube3D onCrack={handleCrack} />

    </div>
  );
};
