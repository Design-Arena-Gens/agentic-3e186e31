import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f5f6fb',
          100: '#eceef7',
          200: '#d6dcf0',
          300: '#b0bce1',
          400: '#8797d0',
          500: '#666fbf',
          600: '#4e55a6',
          700: '#404688',
          800: '#383d71',
          900: '#2f335c'
        }
      }
    }
  },
  plugins: []
};

export default config;
