/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './App.tsx', './components/**/*.{ts,tsx}', './contexts/**/*.{ts,tsx}', './index.tsx'],
  theme: {
    extend: {
      fontFamily: { sans: ['Vazirmatn', 'system-ui', 'sans-serif'] },
      colors: {
        islamic: {
          dark: '#0d4a3b',
          light: '#1a6e5a',
          gold: '#b59f73',
          bg: '#f8f9fa',
        },
      },
    },
  },
  plugins: [],
};
