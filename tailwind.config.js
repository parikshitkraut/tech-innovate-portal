/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./assets/**/*.{js,html}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#080B18',
          navyCard: '#0D1226',
          blue: '#386BFF',
          purple: '#8B5CF6',
          cyan: '#00D4FF',
          gold: '#D4AF37',
          goldLight: '#F6E05E',
          goldDark: '#B7791F',
        },
        gold: {
          300: '#FDE047',
          400: '#FACC15',
          500: '#D4AF37',
          600: '#CA8A04',
          700: '#A16207',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
};
