/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#080B10',
          secondary: '#11151B',
          card: 'rgba(17, 21, 27, 0.65)',
        },
        glass: {
          surface: 'rgba(255, 255, 255, 0.055)',
          surfaceHover: 'rgba(255, 255, 255, 0.085)',
          border: 'rgba(255, 255, 255, 0.15)',
          borderHover: 'rgba(255, 255, 255, 0.28)',
          highlight: 'rgba(255, 255, 255, 0.25)',
        },
        text: {
          primary: '#F5F6F7',
          secondary: '#AEB4BD',
          muted: '#717885',
        },
        accent: {
          DEFAULT: '#E2E8F0',
          silver: '#C8D1DC',
          ice: '#A5C4E8',
          blue: '#3875B8',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass-sm': '0 4px 16px 0 rgba(0, 0, 0, 0.35)',
        'glass-md': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'glass-lg': '0 20px 48px -10px rgba(0, 0, 0, 0.65)',
        'glow-silver': '0 0 25px rgba(255, 255, 255, 0.15)',
        'glow-ice': '0 0 35px rgba(120, 180, 255, 0.15)',
        'inner-light': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.2)',
      },
      backdropBlur: {
        'xs': '2px',
        'glass': '16px',
        'glass-heavy': '24px',
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'float-reverse': 'floatReverse 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'orbit': 'orbit 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(10px) rotate(-2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      }
    },
  },
  plugins: [],
}
