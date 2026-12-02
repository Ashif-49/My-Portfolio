import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
  id?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  id
}) => {
  return (
    <div
      id={id}
      onClick={onClick}
      className={`
        crystal-panel relative rounded-[26px] p-6 sm:p-7 overflow-hidden
        ${hoverEffect ? 'hover:-translate-y-0.5' : ''}
        ${className}
      `}
    >
      {/* Subtle top inner reflection ray */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/25 to-transparent pointer-events-none" />
      {children}
    </div>
  );
};
