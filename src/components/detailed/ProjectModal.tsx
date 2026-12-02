import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, Layers } from 'lucide-react';
import { Project } from '../../types/portfolio';
import { TechBadge } from '../common/TechBadge';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/50 dark:bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-white/95 dark:bg-[#0F141D]/95 text-slate-900 dark:text-white backdrop-blur-[32px] border border-slate-200 dark:border-white/20 rounded-[28px] shadow-[0_25px_70px_rgba(15,23,42,0.18)] dark:shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top glossy edge reflection */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-slate-300 dark:via-white/40 to-transparent pointer-events-none" />

        {/* Modal Header */}
        <div className="relative p-5 sm:p-7 border-b border-slate-200/80 dark:border-white/[0.08] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl overflow-hidden bg-slate-900 dark:bg-black/50 border border-slate-200 dark:border-white/10 shrink-0">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-blue-500/10 dark:bg-white/[0.06] border border-blue-500/20 dark:border-white/10 text-blue-700 dark:text-blue-200">
                  {project.status || "Completed"}
                </span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight break-words">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#AEB4BD] break-words">
                {project.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-white/70 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/10 transition-colors focus:outline-none shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
          {/* Description */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD] mb-2 flex items-center gap-2">
              <span>Overview</span>
            </h4>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-[#D1D5DB] break-words">
              {project.description}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-300" />
              <span>Key Features & Architecture</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] min-w-0"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 mt-2 shrink-0" />
                  <span className="text-xs text-slate-700 dark:text-[#E5E7EB] leading-relaxed break-words">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#AEB4BD] mb-3 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-blue-300" />
              <span>Technology Stack</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <TechBadge key={tech} name={tech} size="sm" variant="chip" />
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer / Actions */}
        <div className="p-5 sm:p-6 border-t border-slate-200/80 dark:border-white/[0.08] bg-slate-50/90 dark:bg-black/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="crystal-btn flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium"
            >
              <Github className="w-4 h-4" />
              <span>View GitHub Repository</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          ) : (
            <span className="text-xs text-slate-500 dark:text-[#AEB4BD] italic">
              Repository details will be published soon
            </span>
          )}

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full text-xs sm:text-sm font-medium text-slate-600 dark:text-[#AEB4BD] hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
