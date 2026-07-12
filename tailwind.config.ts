import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './features/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette ispirata a EA Sports FC: sfondo scuro, dettagli blu/verdi.
        background: {
          DEFAULT: '#0a0e14',
          panel: '#111826',
          elevated: '#161f2e',
        },
        border: {
          DEFAULT: '#232d3f',
        },
        primary: {
          DEFAULT: '#1e6fff',
          50: '#e9f1ff',
          100: '#c7dbff',
          400: '#4d8fff',
          500: '#1e6fff',
          600: '#0d54d6',
          700: '#0a3fa3',
        },
        accent: {
          DEFAULT: '#00e6a0',
          400: '#22f0b0',
          500: '#00e6a0',
          600: '#00b880',
        },
        warning: {
          DEFAULT: '#f5c04c',
        },
        danger: {
          DEFAULT: '#ff4d5e',
        },
      },
      boxShadow: {
        glow: '0 0 24px rgba(30, 111, 255, 0.25)',
        glowGreen: '0 0 24px rgba(0, 230, 160, 0.25)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
