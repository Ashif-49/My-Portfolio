import React from 'react';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { EDUCATION_DATA } from '../../data/portfolioData';

interface EducationOverviewProps {
  onViewAll: () => void;
}

export const EducationOverview: React.FC<EducationOverviewProps> = ({ onViewAll }) => {
  return (
    <div className="crystal-panel relative rounded-[26px] p-5 sm:p-7 flex flex-col justify-between h-full min-w-0 group transition-all duration-300">
      
      {/* Top inner reflection highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/30 to-transparent pointer-events-none" />

      <div className="min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-700 dark:text-white/90 shrink-0">
              <GraduationCap className="w-4 h-4 stroke-[2]" />
            </div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-[#F5F6F7]">
              Education
            </h2>
          </div>

          <button
            onClick={onViewAll}
            className="crystal-btn flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-600 dark:text-[#AEB4BD] hover:text-slate-950 dark:hover:text-white shrink-0 cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Education Cards */}
        <div className="space-y-2.5 min-w-0">
          {/* Degree 1: College */}
          <div className="crystal-card-inner rounded-xl p-3 sm:p-3.5 group/item transition-all min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 dark:text-[#F5F6F7] leading-snug break-words">
                  {EDUCATION_DATA[0].degree}
                </h3>
                <p className="text-[11px] text-slate-600 dark:text-[#AEB4BD] mt-0.5 break-words">
                  {EDUCATION_DATA[0].institution}
                </p>
              </div>
              <span className="self-start sm:self-auto shrink-0 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 dark:border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                {EDUCATION_DATA[0].score}
              </span>
            </div>
          </div>

          {/* Schooling (HSC & SSLC) in responsive 1/2-col grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 min-w-0">
            <div className="crystal-card-inner rounded-xl p-2.5 sm:p-3 group/item transition-all min-w-0">
              <p className="text-[11px] font-semibold text-slate-900 dark:text-[#F5F6F7] leading-tight">
                Class XII (HSC)
              </p>
              <p className="text-[10.5px] text-slate-600 dark:text-[#AEB4BD] mt-0.5 break-words">
                Laurel Hr. Sec. School
              </p>
              <div className="flex items-center justify-between text-[10px] text-blue-600 dark:text-blue-300 font-medium mt-1.5 pt-1 border-t border-slate-200/80 dark:border-white/[0.04]">
                <span>2023</span>
                <span>71.3%</span>
              </div>
            </div>

            <div className="crystal-card-inner rounded-xl p-2.5 sm:p-3 group/item transition-all min-w-0">
              <p className="text-[11px] font-semibold text-slate-900 dark:text-[#F5F6F7] leading-tight">
                Class X (SSLC)
              </p>
              <p className="text-[10.5px] text-slate-600 dark:text-[#AEB4BD] mt-0.5 break-words">
                Saradha Vidhyala Matric
              </p>
              <div className="flex items-center justify-between text-[10px] text-blue-600 dark:text-blue-300 font-medium mt-1.5 pt-1 border-t border-slate-200/80 dark:border-white/[0.04]">
                <span>2022</span>
                <span>Pass</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
