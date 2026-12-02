import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-[#0A0D13]/80 backdrop-blur-[20px] py-8 sm:py-10 px-4 sm:px-6 w-full max-w-full transition-colors duration-300">
      <div className="max-w-[1340px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
        {/* Left Side: Name and Title */}
        <div className="text-center md:text-left min-w-0">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight break-words">
            {PERSONAL_INFO.name}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#AEB4BD] break-words">
            {PERSONAL_INFO.title}
          </p>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-600 dark:text-[#AEB4BD] hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/[0.08] hover:border-slate-300 dark:hover:border-white/20 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-600 dark:text-[#AEB4BD] hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/[0.08] hover:border-slate-300 dark:hover:border-white/20 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Send email"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-600 dark:text-[#AEB4BD] hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/[0.08] hover:border-slate-300 dark:hover:border-white/20 transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right Side: Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-xs text-slate-500 dark:text-[#AEB4BD]/80 text-center md:text-right">
          <span className="leading-relaxed">
            © {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </span>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-700 dark:text-white/80 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
