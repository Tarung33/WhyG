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
        whyg: {
          // Light mode surface tokens
          bg: '#FFFFFF',
          'soft-bg': '#F7F7F5',
          surface: '#F1F1EF',
          black: '#0A0A0A',
          'black-sec': '#171717',
          gray: '#6B6B68',
          'light-gray': '#A0A09C',
          border: '#E5E5E2',

          // Signature Gold tokens
          gold: '#C89B3C',
          'gold-bright': '#E2BD67',
          'gold-deep': '#927029',

          // Dark mode surface tokens
          'dark-bg': '#080808',
          'dark-sec': '#111111',
          'dark-elevated': '#171717',
          'dark-text': '#F5F3EE',
          'dark-text-sec': '#999995',
          'dark-border': '#292929',
          'dark-gold': '#D6A93B',
        }
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Instrument Sans"', 'Geist', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        editorial: '0.15em',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
