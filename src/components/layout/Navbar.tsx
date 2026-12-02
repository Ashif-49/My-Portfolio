import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pt-3 sm:pt-6 transition-all duration-300 pointer-events-none">
      <nav
        className={`
          w-full max-w-[1320px] min-w-0 h-[54px] sm:h-[64px]
          rounded-full px-3.5 sm:px-6
          flex items-center justify-between gap-2
          transition-all duration-300 pointer-events-auto
          ${
            scrolled
              ? 'bg-white/90 dark:bg-[#10151E]/90 backdrop-blur-[28px] border border-slate-200/90 dark:border-white/[0.18] shadow-[0_12px_36px_rgba(15,23,42,0.08)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.75)]'
              : 'bg-white/75 dark:bg-[#121822]/70 backdrop-blur-[24px] border border-slate-200/75 dark:border-white/[0.14] shadow-[0_8px_24px_rgba(15,23,42,0.05)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          }
        `}
      >
        {/* Left: Code Icon + Mohammed Ashif K */}
        <button
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2 sm:gap-2.5 text-left group focus:outline-none min-w-0 shrink cursor-pointer"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm shrink-0 bg-slate-100 dark:bg-white/[0.08] border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white/90 group-hover:bg-slate-200/80 dark:group-hover:bg-white/15 group-hover:border-slate-300 dark:group-hover:border-white/30">
            <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-800 dark:text-white" />
          </div>
          <span className="font-semibold text-xs sm:text-[15px] tracking-tight transition-colors truncate max-w-[155px] sm:max-w-none text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-accent-silver">
            {PERSONAL_INFO.name}
          </span>
        </button>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden xl:flex items-center gap-1 2xl:gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`
                  relative px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200
                  rounded-full focus:outline-none select-none cursor-pointer
                  ${
                    isActive
                      ? 'text-slate-950 dark:text-white font-semibold'
                      : 'text-slate-600 dark:text-[#AEB4BD] hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/[0.04]'
                  }
                `}
              >
                {link.label}
                {/* Active Indicator Underline / Glow */}
                {isActive && (
                  <span className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-slate-900 dark:bg-white shadow-[0_0_8px_rgba(15,23,42,0.35)] dark:shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Theme Toggle & Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Current: ${isDark ? 'Dark' : 'Light'} Mode — Click to switch`}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-200 focus:outline-none shrink-0 cursor-pointer shadow-sm bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.12] text-amber-600 dark:text-blue-200/90 hover:bg-slate-200/80 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/25"
          >
            {isDark ? (
              <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-200" />
            ) : (
              <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 fill-amber-500/20" />
            )}
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="xl:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors focus:outline-none shrink-0 cursor-pointer bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.12] text-slate-800 dark:text-white hover:bg-slate-200/80 dark:hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown Panel */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed top-[68px] sm:top-[82px] left-4 right-4 rounded-3xl p-4 sm:p-5 z-50 animate-in fade-in slide-in-from-top-4 duration-200 pointer-events-auto max-h-[80vh] overflow-y-auto bg-white/95 dark:bg-[#0F141D]/98 backdrop-blur-[32px] border border-slate-200 dark:border-white/20 shadow-[0_20px_50px_rgba(15,23,42,0.14)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`
                    w-full min-w-0 truncate py-2.5 px-3 sm:px-3.5 rounded-xl text-left text-xs sm:text-sm font-medium transition-all cursor-pointer
                    ${
                      isActive
                        ? 'bg-slate-900 dark:bg-white/15 text-white border border-slate-900 dark:border-white/25 shadow-sm'
                        : 'text-slate-600 dark:text-[#AEB4BD] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                    }
                  `}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
