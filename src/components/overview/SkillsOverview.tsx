import React from 'react';
import { Settings, ArrowRight } from 'lucide-react';
import { TechBadge } from '../common/TechBadge';

interface SkillsOverviewProps {
  onExploreSkills: () => void;
}

export const SkillsOverview: React.FC<SkillsOverviewProps> = ({ onExploreSkills }) => {
  return (
    <div className="crystal-panel relative rounded-[26px] p-5 sm:p-7 flex flex-col justify-between h-full min-w-0 group transition-all duration-300">
      
      {/* Top inner reflection highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/30 to-transparent pointer-events-none" />

      <div className="min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 flex-wrap mb-4 sm:mb-5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-700 dark:text-white/90 shrink-0">
              <Settings className="w-4 h-4 stroke-[2]" />
            </div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-[#F5F6F7]">
              Technical Skills
            </h2>
          </div>

          <button
            onClick={onExploreSkills}
            className="crystal-btn flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-600 dark:text-[#AEB4BD] hover:text-slate-950 dark:hover:text-white shrink-0 cursor-pointer"
          >
            <span>Explore Skills</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Glass Chips */}
        <div className="flex flex-col gap-2 sm:gap-2.5">
          {/* Row 1: Java, MySQL, OOP */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <TechBadge name="Java" size="sm" variant="chip" />
            <TechBadge name="MySQL" size="sm" variant="chip" />
            <TechBadge name="OOP" size="sm" variant="chip" />
          </div>

          {/* Row 2: React.js, Spring Boot */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <TechBadge name="React.js" size="sm" variant="chip" />
            <TechBadge name="Spring Boot" size="sm" variant="chip" />
          </div>

          {/* Row 3: HTML, CSS, JavaScript */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <TechBadge name="HTML" size="sm" variant="chip" />
            <TechBadge name="CSS" size="sm" variant="chip" />
            <TechBadge name="JavaScript" size="sm" variant="chip" />
          </div>
        </div>
      </div>

      {/* Bottom note */}
      <div className="pt-4 mt-auto">
        <p className="text-[11px] text-slate-500 dark:text-[#AEB4BD]/60 font-normal dark:font-light">
          Core concepts & modern enterprise stacks
        </p>
      </div>
    </div>
  );
};
