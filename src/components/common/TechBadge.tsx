import React from 'react';

interface TechBadgeProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'glass' | 'chip';
  className?: string;
}

export const TechBadge: React.FC<TechBadgeProps> = ({
  name,
  size = 'md',
  variant = 'glass',
  className = ''
}) => {
  // Brand details with stylized SVGs and color signatures
  const renderIcon = () => {
    switch (name.toLowerCase()) {
      case 'java':
        return (
          <span className="text-[#EA2D2E] mr-1.5 inline-flex items-center">
            {/* Java Cup Icon */}
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8h1a4 4 0 0 1 0 8h-1" stroke="#E76F51" />
              <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" stroke="#F4A261" />
              <line x1="6" y1="1" x2="6" y2="4" stroke="#E76F51" />
              <line x1="10" y1="1" x2="10" y2="4" stroke="#E76F51" />
              <line x1="14" y1="1" x2="14" y2="4" stroke="#E76F51" />
            </svg>
          </span>
        );
      case 'mysql':
      case 'database fundamentals':
        return (
          <span className="text-[#00758F] mr-1.5 inline-flex items-center">
            {/* Database cylinder */}
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <ellipse cx="12" cy="5" rx="9" ry="3" stroke="#00758F" />
              <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" stroke="#00758F" />
              <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" stroke="#00758F" />
            </svg>
          </span>
        );
      case 'react.js':
      case 'react':
        return (
          <span className="text-[#61DAFB] mr-1.5 inline-flex items-center">
            {/* React atom */}
            <svg className="w-4 h-4 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.8">
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
              <circle cx="12" cy="12" r="1.5" fill="#61DAFB" />
            </svg>
          </span>
        );
      case 'spring boot':
      case 'spring':
        return (
          <span className="text-[#6DB33F] mr-1.5 inline-flex items-center">
            {/* Spring Leaf */}
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="#6DB33F" strokeWidth="2">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
          </span>
        );
      case 'html':
      case 'html5':
        return (
          <span className="text-[#E34F26] mr-1.5 inline-flex items-center font-bold text-xs">
            {/* HTML shield */}
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="#E34F26" strokeWidth="2">
              <path d="M4 3l1.8 15.5L12 21l6.2-2.5L20 3H4z" />
              <path d="M16 7H8l.5 4h7l-.5 4.5L12 17l-3-1.5-.2-2" strokeWidth="1.5" />
            </svg>
          </span>
        );
      case 'css':
      case 'css3':
        return (
          <span className="text-[#1572B6] mr-1.5 inline-flex items-center font-bold text-xs">
            {/* CSS shield */}
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="#1572B6" strokeWidth="2">
              <path d="M4 3l1.8 15.5L12 21l6.2-2.5L20 3H4z" />
              <path d="M16 7H8l.3 3h7.4l-.5 4.5L12 16l-3.2-1.5" strokeWidth="1.5" />
            </svg>
          </span>
        );
      case 'javascript':
      case 'js':
        return (
          <span className="bg-[#F7DF1E] text-black font-extrabold text-[9px] px-1 py-0.5 rounded-[3px] mr-1.5 inline-flex items-center">
            JS
          </span>
        );
      case 'oop':
      case 'object-oriented programming':
      case 'object-oriented programming (oop)':
        return (
          <span className="text-indigo-600 dark:text-[#7F9CF5] mr-1.5 font-mono text-xs font-semibold">
            {'</>'}
          </span>
        );
      case 'cloud fundamentals':
        return (
          <span className="text-sky-600 dark:text-[#38BDF8] mr-1.5 inline-flex items-center">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
            </svg>
          </span>
        );
      case 'networking fundamentals':
        return (
          <span className="text-violet-600 dark:text-[#A78BFA] mr-1.5 inline-flex items-center">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <line x1="3.6" y1="9" x2="20.4" y2="9" />
              <line x1="3.6" y1="15" x2="20.4" y2="15" />
              <path d="M11.5 3a17 17 0 0 0 0 18" />
              <path d="M12.5 3a17 17 0 0 1 0 18" />
            </svg>
          </span>
        );
      default:
        return (
          <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-accent-silver/50 mr-1.5" />
        );
    }
  };

  const sizeClasses = {
    sm: 'text-xs px-2.5 py-1',
    md: 'text-xs sm:text-[13px] px-3.5 py-1.5',
    lg: 'text-sm px-4 py-2',
  }[size];

  const variantClasses = variant === 'chip' 
    ? 'crystal-chip rounded-full font-medium text-slate-800 dark:text-[#E2E8F0] shadow-sm'
    : 'crystal-card-inner rounded-xl font-medium text-slate-800 dark:text-[#E2E8F0] shadow-sm';

  return (
    <div className={`inline-flex items-center transition-all duration-200 select-none ${sizeClasses} ${variantClasses} ${className}`}>
      {renderIcon()}
      <span className="tracking-wide">{name}</span>
    </div>
  );
};
