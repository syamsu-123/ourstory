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
        app: {
          DEFAULT: 'rgb(var(--c-app) / <alpha-value>)',
          2: 'rgb(var(--c-app-2) / <alpha-value>)',
          3: 'rgb(var(--c-app-3) / <alpha-value>)',
        },
        surface: {
          DEFAULT: 'rgb(var(--c-surface) / <alpha-value>)',
          2: 'rgb(var(--c-surface-2) / <alpha-value>)',
          3: 'rgb(var(--c-surface-3) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--c-ink) / <alpha-value>)',
          2: 'rgb(var(--c-ink-2) / <alpha-value>)',
          muted: 'rgb(var(--c-ink-muted) / <alpha-value>)',
        },
        romantic: {
          pink: '#E88ABF',
          pinkSoft: '#F4B9D9',
          purple: '#A995E8',
          indigo: '#8F93EA',
          soft: '#F5F3FA',
          muted: '#AEA6C2',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        organic: '22px',
        'organic-lg': '24px',
      },
      boxShadow: {
        soft: '0 20px 44px -34px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.065)',
        'soft-lg': '0 34px 70px -40px rgba(0,0,0,0.94), inset 0 1px 0 rgba(255,255,255,0.08)',
        'inner-soft': 'inset 0 1px 0 rgba(255,255,255,0.075), inset 0 -1px 0 rgba(0,0,0,0.22)',
        'pink-glow': '0 10px 26px -14px rgba(232,138,191,0.42), 0 0 30px -16px rgba(169,149,232,0.3)',
        glass: '0 22px 48px -32px rgba(0,0,0,0.88), inset 0 1px 0 rgba(255,255,255,0.055)',
        glow: '0 10px 26px -15px rgba(232,138,191,0.46)',
        'glow-sm': '0 6px 18px -11px rgba(232,138,191,0.42)',
        'glow-lg': '0 18px 40px -18px rgba(232,138,191,0.5)',
        elevated: '0 34px 70px -40px rgba(0,0,0,0.94), 0 0 60px -32px rgba(232,138,191,0.24), inset 0 1px 0 rgba(255,255,255,0.08)',
      },
      transitionTimingFunction: {
        organic: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        320: '320ms',
        350: '350ms',
        400: '400ms',
        420: '420ms',
      },
      animation: {
        float: 'float 9s ease-in-out infinite',
        'float-slow': 'float 13s ease-in-out infinite',
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'soft-glow': 'softGlow 5s ease-in-out infinite alternate',
        breathe: 'breathe 6s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite',
        'fade-in': 'fadeRise 400ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in-up': 'fadeRise 500ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        fadeRise: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        softGlow: {
          '0%': { opacity: '0.3', filter: 'blur(20px)' },
          '100%': { opacity: '0.55', filter: 'blur(30px)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.5' },
          '50%': { transform: 'scale(1.08)', opacity: '0.8' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) rotate(0deg)' },
          '33%': { transform: 'translate3d(8px,-12px,0) rotate(2deg)' },
          '66%': { transform: 'translate3d(-6px,8px,0) rotate(-2deg)' },
        },
      }
    },
  },
  plugins: [],
}
