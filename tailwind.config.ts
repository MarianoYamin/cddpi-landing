import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta principal — dark mode absoluto + acentos cian
        cyan: {
          DEFAULT: '#00FFFF',
          dim: '#00CCCC',
          glow: '#00FFFFCC',
          dark: '#003333',
        },
        bg: {
          primary: '#000000',
          secondary: '#0A0A0A',
          tertiary: '#111111',
        },
        glass: 'rgba(255, 255, 255, 0.04)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        // Grid técnico para fondos
        'grid-cyan':
          'linear-gradient(rgba(0,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.06) 1px, transparent 1px)',
        // Gradiente radial para halos
        'radial-cyan':
          'radial-gradient(circle at center, rgba(0,255,255,0.15), transparent 70%)',
      },
      backgroundSize: {
        'grid-md': '50px 50px',
      },
      animation: {
        // Animaciones custom — escaneo láser, glow pulsante
        scan: 'scan 4s linear infinite',
        'pulse-cyan': 'pulse-cyan 2s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
        'pulse-cyan': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,255,255,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0,255,255,0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        cyan: '0 0 20px rgba(0,255,255,0.4)',
        'cyan-lg': '0 0 60px rgba(0,255,255,0.5)',
      },
    },
  },
  plugins: [],
};

export default config;
