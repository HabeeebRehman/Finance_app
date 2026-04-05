/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        surface: {
          50: '#f8f7f4',
          100: '#f0ede6',
          200: '#e2ddd4',
          300: '#cec6b8',
          900: '#1a1814',
          950: '#110f0c',
        },
        ink: {
          DEFAULT: '#1a1814',
          muted: '#6b6560',
          subtle: '#9c9690',
        },
        accent: {
          DEFAULT: '#c8a96e',
          light: '#e8d5a8',
          dark: '#a8893e',
        },
        success: '#4a9268',
        danger: '#c45c5c',
        info: '#5c7ec4',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-in': 'slideIn 0.35s ease forwards',
        'count-up': 'countUp 0.8s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideIn: {
          '0%': { opacity: 0, transform: 'translateX(-12px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 2px 8px rgba(0,0,0,0.08), 0 8px 32px rgba(0,0,0,0.1)',
        'inset-sm': 'inset 0 1px 3px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}
