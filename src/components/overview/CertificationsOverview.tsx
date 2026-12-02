import React from 'react';
import { Award, ArrowRight, ShieldCheck, ExternalLink, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../../data/portfolioData';

interface CertificationsOverviewProps {
  onViewAll: () => void;
}

export const CertificationsOverview: React.FC<CertificationsOverviewProps> = ({ onViewAll }) => {
  return (
    <div className="crystal-panel relative rounded-[26px] p-5 sm:p-7 flex flex-col justify-between h-full min-w-0 group transition-all duration-300">
      
      {/* Top inner reflection highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/30 to-transparent pointer-events-none" />

      <div className="min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-700 dark:text-white/90 shrink-0">
              <Award className="w-4 h-4 stroke-[2]" />
            </div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-[#F5F6F7]">
              Certifications
            </h2>
          </div>

          <button
            onClick={onViewAll}
            className="crystal-btn flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-600 dark:text-[#AEB4BD] hover:text-slate-950 dark:hover:text-white cursor-pointer shrink-0"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Clickable Certification Cards in Overview Panel */}
        <div className="space-y-2.5 min-w-0">
          {CERTIFICATIONS_DATA.map((cert) => (
            <a
              key={cert.id}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`Open ${cert.buttonLabel} on ${cert.platform}`}
              className="crystal-card-inner rounded-xl p-3 flex items-start gap-3 group/item transition-all cursor-pointer min-w-0"
            >
              <div className="w-7 h-7 rounded-lg bg-sky-500/10 dark:bg-white/[0.04] border border-sky-500/20 dark:border-white/[0.08] flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0 mt-0.5 group-hover/item:border-sky-500/40 dark:group-hover/item:border-white/20 transition-colors">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1.5 flex-wrap">
                  <span className="text-[10px] font-semibold tracking-wider uppercase text-slate-500 dark:text-[#AEB4BD]/90 break-words">
                    {cert.platform}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{cert.badgeLabel}</span>
                  </span>
                </div>
                <h3 className="text-xs sm:text-[13px] font-semibold text-slate-900 dark:text-[#F5F6F7] leading-snug group-hover/item:text-blue-700 dark:group-hover/item:text-white transition-colors mt-0.5 break-words">
                  {cert.title}
                </h3>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] font-medium text-blue-600 dark:text-blue-300/90 group-hover/item:text-blue-700 dark:group-hover/item:text-blue-200">
                  <span>{cert.buttonLabel}</span>
                  <ExternalLink className="w-3 h-3 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
