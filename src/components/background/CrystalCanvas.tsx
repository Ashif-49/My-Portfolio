import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export const CrystalCanvas: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none transition-colors duration-500">
      {/* 1. Base Ambient Atmosphere */}
      <div 
        className={`absolute inset-0 transition-colors duration-500 ${
          isDark 
            ? 'bg-[#080B10]' 
            : 'bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0]'
        }`} 
      />

      {/* 2. Soft Ambient Lighting Halos */}
      {/* Spotlight behind Hero Portrait */}
      <div 
        className={`absolute top-[8%] left-[8%] w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full blur-[100px] sm:blur-[140px] transition-all duration-500 ${
          isDark ? 'opacity-25' : 'opacity-40'
        }`}
        style={{ 
          background: isDark 
            ? 'radial-gradient(circle, rgba(56, 117, 184, 0.6) 0%, rgba(165, 196, 232, 0.15) 50%, transparent 70%)'
            : 'radial-gradient(circle, rgba(56, 189, 248, 0.35) 0%, rgba(147, 197, 253, 0.15) 50%, transparent 70%)'
        }}
      />

      {/* Soft Center Highlight */}
      <div 
        className={`absolute top-[18%] left-[20%] sm:left-[45%] w-[350px] sm:w-[600px] h-[300px] sm:h-[400px] rounded-full blur-[120px] sm:blur-[160px] transition-all duration-500 ${
          isDark ? 'opacity-20' : 'opacity-50'
        }`}
        style={{ 
          background: isDark 
            ? 'radial-gradient(ellipse, rgba(255, 255, 255, 0.4) 0%, rgba(140, 160, 190, 0.1) 60%, transparent 80%)'
            : 'radial-gradient(ellipse, rgba(255, 255, 255, 0.9) 0%, rgba(203, 213, 225, 0.2) 60%, transparent 80%)'
        }}
      />

      {/* Subtle Right Halo */}
      <div 
        className={`absolute top-[25%] right-[5%] w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full blur-[120px] sm:blur-[150px] transition-all duration-500 ${
          isDark ? 'opacity-20' : 'opacity-35'
        }`}
        style={{ 
          background: isDark 
            ? 'radial-gradient(circle, rgba(60, 90, 130, 0.4) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(125, 211, 252, 0.3) 0%, transparent 70%)'
        }}
      />

      {/* Bottom Center Subtle Glow for Content Rows */}
      <div 
        className={`absolute top-[65%] left-[10%] sm:left-[25%] w-[500px] sm:w-[800px] h-[400px] sm:h-[500px] rounded-full blur-[140px] sm:blur-[180px] transition-all duration-500 ${
          isDark ? 'opacity-15' : 'opacity-30'
        }`}
        style={{ 
          background: isDark 
            ? 'radial-gradient(ellipse, rgba(40, 70, 110, 0.5) 0%, transparent 70%)'
            : 'radial-gradient(ellipse, rgba(186, 230, 253, 0.35) 0%, transparent 70%)'
        }}
      />

      {/* 3. Fluid Smoke Wave / Graphite Ribbon SVG Overlay */}
      <svg
        className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
          isDark ? 'opacity-35 sm:opacity-40 mix-blend-screen' : 'opacity-25 sm:opacity-30 mix-blend-multiply'
        }`}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="smokeGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isDark ? "#1E293B" : "#94A3B8"} stopOpacity={isDark ? "0.4" : "0.3"} />
            <stop offset="50%" stopColor={isDark ? "#334155" : "#CBD5E1"} stopOpacity={isDark ? "0.15" : "0.2"} />
            <stop offset="100%" stopColor={isDark ? "#0F172A" : "#F1F5F9"} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbonShine" x1="0%" y1="0%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="45%" stopColor="white" stopOpacity={isDark ? "0.12" : "0.4"} />
            <stop offset="55%" stopColor={isDark ? "#A5C4E8" : "#38BDF8"} stopOpacity={isDark ? "0.18" : "0.3"} />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ambient curving waves */}
        <path
          d="M-100,200 C300,50 600,400 1100,150 C1300,50 1500,200 1600,280 L1600,900 L-100,900 Z"
          fill="url(#smokeGrad1)"
        />
        <path
          d="M-50,220 C320,70 610,420 1110,170 C1310,70 1510,220 1600,290"
          fill="none"
          stroke="url(#ribbonShine)"
          strokeWidth="1.5"
          filter="blur(1px)"
        />
        <path
          d="M-100,650 C250,520 750,780 1200,560 C1400,460 1550,520 1650,580"
          fill="none"
          stroke="url(#ribbonShine)"
          strokeWidth="1"
          opacity="0.6"
        />
      </svg>

      {/* 4. Floating 3D Crystal Diamonds */}
      
      {/* Crystal 1: Top Left Floating Diamond */}
      <div className="hidden sm:block absolute top-[18%] left-[2%] xl:left-[3.5%] w-14 h-24 sm:w-16 sm:h-28 animate-float-1 z-10 pointer-events-none opacity-85 hover:opacity-100 transition-opacity">
        <img
          src="/crystal-octahedron.svg"
          alt="Crystal Diamond"
          className={`w-full h-full object-contain filter transition-all duration-300 -rotate-12 ${
            isDark 
              ? 'drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]' 
              : 'brightness-[0.78] contrast-125 drop-shadow-[0_10px_20px_rgba(15,23,42,0.16)]'
          }`}
        />
      </div>

      {/* Crystal 2: Middle-Right Crystal Shard */}
      <div className="hidden lg:block absolute top-[36%] right-[25%] xl:right-[27%] w-7 h-20 animate-float-2 z-10 pointer-events-none opacity-85">
        <img
          src="/crystal-shard.svg"
          alt="Crystal Shard"
          className={`w-full h-full object-contain filter transition-all duration-300 ${
            isDark 
              ? 'drop-shadow-[0_0_15px_rgba(165,196,232,0.35)]' 
              : 'brightness-[0.78] contrast-125 drop-shadow-[0_8px_16px_rgba(15,23,42,0.15)]'
          }`}
        />
      </div>

      {/* Crystal 3: Bottom-Right Large Faceted Octahedron Diamond */}
      <div className="hidden lg:block absolute top-[48%] right-[1%] xl:right-[2%] w-24 h-40 sm:w-32 sm:h-52 animate-float-3 z-10 pointer-events-none opacity-90">
        <img
          src="/crystal-octahedron.svg"
          alt="Faceted Crystal Octahedron"
          className={`w-full h-full object-contain filter transition-all duration-300 ${
            isDark 
              ? 'drop-shadow-[0_0_30px_rgba(165,196,232,0.35)]' 
              : 'brightness-[0.78] contrast-125 drop-shadow-[0_15px_30px_rgba(15,23,42,0.18)]'
          }`}
        />
      </div>
    </div>
  );
};
