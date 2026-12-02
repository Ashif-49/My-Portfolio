import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCE_DATA } from '../../data/portfolioData';

interface ExperienceOverviewProps {
  onViewDetails?: () => void;
}

export const ExperienceOverview: React.FC<ExperienceOverviewProps> = ({ onViewDetails }) => {
  const item = EXPERIENCE_DATA[0];

  return (
    <div className="crystal-panel relative rounded-[26px] p-5 sm:p-7 flex flex-col justify-between h-full min-w-0 group transition-all duration-300">
      
      {/* Top inner reflection highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/30 to-transparent pointer-events-none" />

      <div className="min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-700 dark:text-white/90 shrink-0">
              <Briefcase className="w-4 h-4 stroke-[2]" />
            </div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-[#F5F6F7]">
              Experience
            </h2>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] text-xs font-medium text-slate-600 dark:text-[#AEB4BD] shrink-0">
            <Calendar className="w-3.5 h-3.5" />
            <span>{item.period}</span>
          </div>
        </div>

        {/* Company & Role */}
        <div className="mb-4 min-w-0">
          <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white tracking-wide break-words">
            {item.company}
          </h3>
          <p className="text-xs text-slate-600 dark:text-[#AEB4BD] font-medium">
            {item.role || "Software Engineering Intern"}
          </p>
        </div>

        {/* Highlights */}
        <ul className="space-y-2">
          {item.highlights.map((highlight, index) => (
            <li key={index} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-[#9CA3AF] leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500/80 dark:bg-blue-300/80 mt-1.5 shrink-0" />
              <span className="min-w-0 break-words">{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      {onViewDetails && (
        <div className="pt-4 mt-auto">
          <button 
            onClick={onViewDetails}
            className="text-[11px] font-medium text-slate-600 dark:text-[#AEB4BD] hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            View full internship breakdown →
          </button>
        </div>
      )}
    </div>
  );
};
