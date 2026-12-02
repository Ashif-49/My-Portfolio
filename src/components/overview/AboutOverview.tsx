import React from 'react';
import { User, ArrowRight, Puzzle, Target, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface AboutOverviewProps {
  onKnowMore: () => void;
}

export const AboutOverview: React.FC<AboutOverviewProps> = ({ onKnowMore }) => {
  return (
    <div className="crystal-panel relative rounded-[26px] p-5 sm:p-7 flex flex-col justify-between h-full min-w-0 group transition-all duration-300">
      
      {/* Top inner reflection highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/30 to-transparent pointer-events-none" />

      <div className="min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-700 dark:text-white/90 shrink-0">
              <User className="w-4 h-4 stroke-[2]" />
            </div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-[#F5F6F7]">
              About Me
            </h2>
          </div>

          <button
            onClick={onKnowMore}
            className="crystal-btn flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-600 dark:text-[#AEB4BD] hover:text-slate-950 dark:hover:text-white shrink-0 cursor-pointer"
          >
            <span>Know More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Content Paragraph */}
        <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-[#9CA3AF] mb-5 sm:mb-6 break-words">
          {PERSONAL_INFO.aboutText}
        </p>
      </div>

      {/* 3 Smaller Feature Cards Aligned Horizontally */}
      <div className="grid grid-cols-1 min-[350px]:grid-cols-3 gap-2 sm:gap-2.5 pt-2 min-w-0">
        {/* Feature 1: Problem Solving */}
        <div className="crystal-card-inner rounded-xl p-2 sm:p-3 flex flex-col items-center justify-center text-center group/card min-w-0">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center text-slate-700 dark:text-white/80 group-hover/card:text-slate-950 dark:group-hover/card:text-white mb-1.5 sm:mb-2 transition-colors shrink-0">
            <Puzzle className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.8]" />
          </div>
          <span className="text-[10px] sm:text-xs font-medium text-slate-800 dark:text-[#E2E8F0] leading-tight break-words">
            Problem<br />Solving
          </span>
        </div>

        {/* Feature 2: Adaptability */}
        <div className="crystal-card-inner rounded-xl p-2 sm:p-3 flex flex-col items-center justify-center text-center group/card min-w-0">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center text-slate-700 dark:text-white/80 group-hover/card:text-slate-950 dark:group-hover/card:text-white mb-1.5 sm:mb-2 transition-colors shrink-0">
            <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.8]" />
          </div>
          <span className="text-[10px] sm:text-xs font-medium text-slate-800 dark:text-[#E2E8F0] leading-tight break-words">
            Adaptability
          </span>
        </div>

        {/* Feature 3: Continuous Learning */}
        <div className="crystal-card-inner rounded-xl p-2 sm:p-3 flex flex-col items-center justify-center text-center group/card min-w-0">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center text-slate-700 dark:text-white/80 group-hover/card:text-slate-950 dark:group-hover/card:text-white mb-1.5 sm:mb-2 transition-colors shrink-0">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.8]" />
          </div>
          <span className="text-[10px] sm:text-xs font-medium text-slate-800 dark:text-[#E2E8F0] leading-tight break-words">
            Continuous<br />Learning
          </span>
        </div>
      </div>
    </div>
  );
};
