/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          50: '#F5F6F7',
          900: '#0F1419',
          800: '#151B21',
          700: '#1B222A',
          600: '#242B33',
        },
        ink: {
          light: '#0F1419',
          dark: '#EDEFF2',
        },
        amber: {
          DEFAULT: '#E8A33D',
          soft: '#F2C57C',
        },
        teal: {
          DEFAULT: '#4FA9A0',
          soft: '#8FCFC8',
        },
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['"Public Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
