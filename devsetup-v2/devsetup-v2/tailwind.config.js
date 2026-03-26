/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        sans:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          200: '#b8f7ff',
          300: '#80efff',
          400: '#33eaff',
          500: '#00e5ff',
          600: '#00b8cc',
          700: '#007a88',
        },
        accent: {
          300: '#c084fc',
          400: '#a855ff',
          500: '#7b2fff',
          600: '#5b1fbf',
        },
        surface: {
          600: '#2a2d3e',
          700: '#1e2130',
          800: '#14161e',
          900: '#0f1117',
          950: '#08090c',
        },
      },
      animation: {
        'fade-in':   'fadeIn .35s cubic-bezier(.16,1,.3,1)',
        'slide-up':  'slideUp .35s cubic-bezier(.16,1,.3,1)',
        'slide-in':  'slideIn .3s cubic-bezier(.16,1,.3,1)',
        'glow':      'glow 3s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        fadeIn:   { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'none' } },
        slideUp:  { from: { opacity: 0, transform: 'translateY(24px) scale(.97)' }, to: { opacity: 1, transform: 'none' } },
        slideIn:  { from: { opacity: 0, transform: 'translateX(24px)' }, to: { opacity: 1, transform: 'none' } },
        glow:     { '0%,100%': { boxShadow: '0 0 20px rgba(0,229,255,.2)' }, '50%': { boxShadow: '0 0 40px rgba(0,229,255,.5)' } },
        pulseDot: { '0%,100%': { opacity: 1 }, '50%': { opacity: .3 } },
      },
      backgroundImage: {
        'dot-pattern': "radial-gradient(rgba(0,229,255,.07) 1px, transparent 1px)",
        'grid-pattern': "linear-gradient(rgba(0,229,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,.04) 1px,transparent 1px)",
        'glow-radial': "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(123,47,255,.2) 0%, transparent 70%)",
      },
      backgroundSize: {
        'dot-sm': '24px 24px',
        'dot-md': '40px 40px',
        'grid-md': '48px 48px',
      },
    },
  },
  plugins: [],
}
