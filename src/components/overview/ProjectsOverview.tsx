import React from 'react';
import { Rocket, ArrowRight } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { Project } from '../../types/portfolio';

interface ProjectsOverviewProps {
  onViewAll: () => void;
  onSelectProject: (project: Project) => void;
}

export const ProjectsOverview: React.FC<ProjectsOverviewProps> = ({
  onViewAll,
  onSelectProject
}) => {
  return (
    <div className="crystal-panel relative rounded-[26px] p-5 sm:p-7 flex flex-col justify-between h-full min-w-0 group transition-all duration-300">
      
      {/* Top inner reflection highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/30 to-transparent pointer-events-none" />

      <div className="min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-700 dark:text-white/90 shrink-0">
              <Rocket className="w-4 h-4 stroke-[2]" />
            </div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-[#F5F6F7]">
              Featured Projects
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

        {/* Responsive Project Cards: Stack vertically on mobile (<lg) / 3-column on desktop (lg+) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 pt-1 min-w-0">
          {PROJECTS_DATA.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="crystal-card-inner rounded-xl p-3.5 flex flex-col justify-between group/pcard cursor-pointer transition-all min-w-0"
            >
              <div className="min-w-0">
                {/* Thumbnail Area */}
                <div className="w-full h-32 sm:h-36 lg:h-24 rounded-lg overflow-hidden bg-slate-900 dark:bg-black/40 border border-slate-200/80 dark:border-white/[0.1] mb-2.5 relative flex items-center justify-center group-hover/pcard:border-slate-300 dark:group-hover/pcard:border-white/30 transition-all">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover object-center filter brightness-[0.98] group-hover/pcard:scale-105 group-hover/pcard:brightness-105 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F15]/60 dark:from-[#0B0F15]/80 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Title */}
                <h3 className="text-sm lg:text-[13px] font-bold text-slate-900 dark:text-[#F5F6F7] leading-snug tracking-tight mb-1 group-hover/pcard:text-blue-700 dark:group-hover/pcard:text-white transition-colors break-words">
                  {project.title}
                </h3>

                {/* Subtitle / Tech summary */}
                <p className="text-xs lg:text-[11px] text-slate-600 dark:text-[#AEB4BD] font-normal leading-normal line-clamp-1 mb-2">
                  {project.subtitle}
                </p>
              </div>

              {/* View Details Link */}
              <div className="pt-2 mt-auto border-t border-slate-200/80 dark:border-white/[0.04]">
                <span className="inline-flex items-center gap-1 text-xs lg:text-[11px] font-medium text-slate-600 dark:text-[#AEB4BD] group-hover/pcard:text-slate-950 dark:group-hover/pcard:text-white transition-colors">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 lg:w-3 lg:h-3 group-hover/pcard:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
