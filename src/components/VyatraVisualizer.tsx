import React from 'react';
import { VyatraRoute3D } from './canvas/VyatraRoute3D';

export const VyatraVisualizer: React.FC = () => {
  return (
    <div className="rounded-3xl border border-[#E5E5E2] dark:border-[#292929] bg-[#F7F7F5] dark:bg-[#111111] p-8 lg:p-12 relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

        {/* Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C89B3C]/10 border border-[#C89B3C]/30 text-[#C89B3C]">
            <span className="w-2 h-2 rounded-full bg-[#C89B3C] animate-ping" />
            <span className="font-mono text-xs uppercase font-bold tracking-widest">
              BUILDING
            </span>
          </div>

          <h3 className="font-display font-extrabold text-4xl sm:text-5xl text-[#0A0A0A] dark:text-white tracking-tight">
            VYATRA
          </h3>

          <p className="font-mono text-sm text-[#C89B3C] tracking-widest font-semibold">
            Aim. Arrive. Achieve.
          </p>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E5E2] dark:border-[#292929]">
            <p className="font-sans text-sm sm:text-base text-[#6B6B68] dark:text-[#999995] italic">
              “Why do we know where we want to go, but still get lost learning how to get there?”
            </p>
          </div>

          <div className="pt-2">
            <button className="px-6 py-3 rounded-full bg-[#0A0A0A] dark:bg-white text-white dark:text-black font-sans font-semibold text-xs uppercase tracking-wider hover:bg-[#171717] transition-all">
              Explore 001 →
            </button>
          </div>
        </div>

        {/* 3D Route Map Visualizer */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#080808] border border-[#E5E5E2] dark:border-[#292929] p-4 relative">
          <div className="absolute top-4 left-4 font-mono text-[11px] uppercase tracking-widest text-[#6B6B68]">
            SPATIAL LEARNING NAVIGATION
          </div>
          <VyatraRoute3D />
        </div>

      </div>
    </div>
  );
};
