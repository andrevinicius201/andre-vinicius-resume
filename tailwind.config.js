/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6F7F9',
        ink: '#0F1B2D',
        muted: '#4F5B6E',
        line: '#DCE1E9',
        accent: { DEFAULT: '#1B45C9', dark: '#14339A', soft: '#E8EEFC' },
        now: '#C97F00',
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
