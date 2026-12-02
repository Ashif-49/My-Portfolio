import React from 'react';
import { Github, Linkedin, ArrowRight, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface IntroCardProps {
  onContactClick: () => void;
  onDownloadResume: () => void;
}

export const IntroCard: React.FC<IntroCardProps> = ({
  onContactClick,
  onDownloadResume
}) => {
  return (
    <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full max-w-full lg:max-w-xl xl:max-w-2xl min-w-0 py-2">
      {/* 1. Pill: "Welcome to my Portfolio 👋" */}
      <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full max-w-full bg-white/90 dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/[0.14] backdrop-blur-[14px] shadow-[0_4px_14px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.3)] mb-3 sm:mb-5 select-none hover:border-slate-300 dark:hover:border-white/25 transition-colors">
        <span className="text-[11px] sm:text-xs xl:text-[13px] font-medium tracking-wide text-slate-800 dark:text-white/90 break-words">
          {PERSONAL_INFO.greetingPill}
        </span>
      </div>

      {/* 2. Main Heading: "Mohammed Ashif K" */}
      <h1 className="text-[28px] sm:text-4xl lg:text-[44px] xl:text-[52px] font-extrabold tracking-tight text-slate-900 dark:text-[#F5F6F7] leading-[1.15] mb-2 sm:mb-3 w-full max-w-full break-words text-balance">
        {PERSONAL_INFO.name}
      </h1>

      {/* 3. Subtitle: "CSE Student & Aspiring Software Engineer" */}
      <p className="text-sm sm:text-lg lg:text-xl font-medium text-slate-600 dark:text-[#AEB4BD] tracking-wide mb-3 sm:mb-5 leading-snug w-full max-w-full break-words text-balance">
        {PERSONAL_INFO.title}
      </p>

      {/* 4. Bio Paragraph */}
      <p className="text-xs sm:text-sm lg:text-[15px] leading-relaxed text-slate-500 dark:text-[#9CA3AF] w-full max-w-xl mb-5 sm:mb-8 break-words">
        {PERSONAL_INFO.bio}
      </p>

      {/* 5. Four Action Buttons (Responsive Grid on Mobile / Inline Row on Desktop) */}
      <div className="w-full max-w-md lg:max-w-none min-w-0">
        <div className="grid grid-cols-2 lg:flex lg:flex-row lg:items-center lg:flex-wrap gap-2.5 sm:gap-3.5 w-full min-w-0">
          {/* Button 1: GitHub */}
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="crystal-btn flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide w-full lg:w-auto min-w-0"
          >
            <Github className="w-4 h-4 text-current shrink-0" />
            <span className="truncate">GitHub</span>
          </a>

          {/* Button 2: LinkedIn */}
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="crystal-btn flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide w-full lg:w-auto min-w-0"
          >
            <Linkedin className="w-4 h-4 text-[#0A66C2] fill-[#0A66C2]/20 shrink-0" />
            <span className="truncate">LinkedIn</span>
          </a>

          {/* Button 3: Contact Me -> */}
          <button
            onClick={onContactClick}
            className="crystal-btn-primary flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide cursor-pointer focus:outline-none col-span-2 lg:col-span-1 w-full lg:w-auto min-w-0"
          >
            <span>Contact Me</span>
            <ArrowRight className="w-4 h-4 text-current stroke-[2.5] shrink-0" />
          </button>

          {/* Button 4: Download Resume */}
          <button
            onClick={onDownloadResume}
            className="crystal-btn flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide cursor-pointer focus:outline-none col-span-2 lg:col-span-1 w-full lg:w-auto min-w-0"
          >
            <Download className="w-4 h-4 text-current shrink-0" />
            <span>Download Resume</span>
          </button>
        </div>
      </div>
    </div>
  );
};
