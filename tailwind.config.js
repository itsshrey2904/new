/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#090A0F',
        panel: '#11131B',
        surface: '#171A25',
        elevated: '#1E2230',
        amber: {
          cinema: '#E5A93C',
          hover: '#F0B94D',
          dim: '#B88325',
        },
        cinema: {
          950: '#090A0F',
          900: '#11131B',
          850: '#171A25',
          800: '#1E2230',
          750: '#262B3D',
          700: '#31374E',
          600: '#454D6B',
          500: '#6B7494',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
