/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        'paper-card': '#F5F5F2',
        graphite: '#1E1E24',
        'graphite-muted': '#686873',
        'graphite-subtle': '#A0A0AA',
        ultramarine: '#1F40E6',
        'ultramarine-dark': '#142CA6',
        periwinkle: '#D8E0FF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Anton', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        anton: ['Anton', 'sans-serif'],
        'display-expanded': ['Anton', 'sans-serif'],
      },
      scale: {
        '108': '1.08',
      },
    },
  },
  plugins: [],
};
