/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Black and white come from the logo. Colour belongs to the bots themselves.
      colors: {
        ink: '#000000',
        paper: '#FFFFFF',
        stage: '#EDEDEB',
        mute: '#575754',
        line: '#D8D8D4',
      },
      fontFamily: {
        sans: ['"Mona Sans Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
