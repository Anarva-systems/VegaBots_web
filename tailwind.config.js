/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // A phone held sideways: little height, so things sit side by side.
      screens: { short: { raw: '(orientation: landscape) and (max-height: 560px)' } },
      // Greys come from the hero and footer. Colour belongs to the bots themselves.
      colors: {
        paper: '#FFFFFF',
        stage: '#EDEBE5',
        line: '#DAD8D1',
        graphite: '#1E1E24',
        'graphite-muted': '#5F5F69',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Anton', 'sans-serif'],
        'display-expanded': ['Anton', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
