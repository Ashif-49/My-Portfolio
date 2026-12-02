import React from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const ProfileCard: React.FC = () => {
  return (
    <div className="relative flex items-center justify-center select-none w-full max-w-[270px] sm:max-w-[340px] xl:max-w-[360px] mx-auto py-3 sm:py-4">
      {/* 1. Offset Frosted Glass Backplane 1 (tilted left) */}
      <div 
        className="absolute w-[192px] h-[246px] sm:w-[270px] sm:h-[340px] lg:w-[290px] lg:h-[370px] max-w-full rounded-[24px] sm:rounded-[36px] backdrop-blur-[16px] transform -rotate-2 sm:-rotate-6 -translate-x-1 sm:-translate-x-3 translate-y-1 pointer-events-none transition-transform duration-500 bg-white/75 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-[0_20px_40px_rgba(15,23,42,0.07)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
      />

      {/* 2. Offset Frosted Glass Backplane 2 (tilted right) */}
      <div 
        className="absolute w-[192px] h-[246px] sm:w-[270px] sm:h-[340px] lg:w-[290px] lg:h-[370px] max-w-full rounded-[24px] sm:rounded-[36px] backdrop-blur-[14px] transform rotate-2 sm:rotate-6 translate-x-1 sm:translate-x-3 translate-y-1 sm:translate-y-2 pointer-events-none transition-transform duration-500 bg-white/55 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06] shadow-[0_20px_40px_rgba(15,23,42,0.05)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
      />

      {/* 3. Glowing Orbital Ring encircling the portrait (safely sized for 320px+ viewports) */}
      <div className="absolute w-[224px] h-[136px] sm:w-[360px] sm:h-[214px] lg:w-[400px] lg:h-[234px] max-w-full pointer-events-none transform -rotate-[22deg] z-20">
        <div className="w-full h-full rounded-[100%] border-[2px] transition-colors duration-300 border-slate-300/70 border-t-blue-500/80 border-r-sky-400/60 border-b-transparent shadow-[0_0_20px_rgba(56,189,248,0.25)] opacity-90 dark:border-white/20 dark:border-t-white/50 dark:border-r-cyan-200/40 dark:border-b-transparent dark:shadow-[0_0_20px_rgba(165,196,232,0.3)] dark:opacity-80" />
      </div>

      {/* Second inner concentric orbital thread */}
      <div className="absolute w-[200px] h-[120px] sm:w-[330px] sm:h-[194px] lg:w-[370px] lg:h-[214px] max-w-full pointer-events-none transform -rotate-[20deg] z-0">
        <div className="w-full h-full rounded-[100%] border-[1px] transition-colors duration-300 border-slate-300/45 border-b-blue-400/45 opacity-70 dark:border-white/10 dark:border-b-white/30 dark:opacity-60" />
      </div>

      {/* 4. Main Portrait Frame */}
      <div className="relative z-10 w-[192px] h-[246px] sm:w-[270px] sm:h-[340px] lg:w-[300px] lg:h-[380px] max-w-full rounded-[24px] sm:rounded-[32px] overflow-hidden backdrop-blur-[24px] group transition-shadow duration-300 bg-gradient-to-b from-white/95 to-slate-100/90 dark:from-[#18212D]/85 dark:to-[#0E131C]/90 border border-slate-200/90 dark:border-white/[0.22] shadow-[0_25px_60px_-10px_rgba(15,23,42,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] dark:shadow-[0_25px_60px_-10px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.3)]">
        
        {/* Top inner glass glare ray */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/70 dark:via-white/50 to-transparent z-20 pointer-events-none" />
        
        {/* Soft background glow within the frame */}
        <div className="absolute inset-0 bg-radial-gradient from-blue-400/10 via-transparent to-transparent opacity-60 pointer-events-none z-0" />

        {/* Mohammed Ashif K's Profile Image */}
        <img
          src={PERSONAL_INFO.profilePhoto}
          onError={(e) => {
            (e.target as HTMLImageElement).src = PERSONAL_INFO.profilePhotoFallback;
          }}
          alt={PERSONAL_INFO.name}
          className="w-full h-full object-cover object-top filter brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Subtle glass reflection overlay at bottom of photo */}
        <div className="absolute inset-x-0 bottom-0 h-20 sm:h-28 pointer-events-none z-10 bg-gradient-to-t from-slate-900/50 via-slate-900/15 to-transparent dark:from-[#0C1118]/90 dark:via-[#0C1118]/40 dark:to-transparent" />

        {/* Status Badge: "● CSE Student" */}
        <div className="absolute bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 z-20">
          <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full backdrop-blur-[16px] transition-all duration-300 bg-white/95 dark:bg-[#121822]/85 border border-slate-200/90 dark:border-white/[0.18] shadow-[0_8px_20px_rgba(15,23,42,0.08)] dark:shadow-[0_8px_20px_rgba(0,0,0,0.6)] text-slate-800 dark:text-white/95">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] sm:text-[12px] font-semibold tracking-wide whitespace-nowrap">
              CSE Student
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
