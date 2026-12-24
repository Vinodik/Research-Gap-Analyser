/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        academic: {
          50: '#f0f5ff',
          100: '#e5edff',
          200: '#cddbfe',
          300: '#a3beff',
          400: '#7096fe',
          500: '#3b6ef6',
          600: '#1d4ed8',
          700: '#1e40af',
          800: '#1e3a8a',
          850: '#111e3b',
          900: '#0c162c',
          950: '#070d1b',
        },
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        slate: {
          850: '#131b2e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        mono: ['"JetBrains Mono"', 'Menlo', 'Consolas', 'monospace'],
      },
      backgroundImage: {
        'scientific-grid': "radial-gradient(rgba(59, 130, 246, 0.12) 1px, transparent 1px)",
        'academic-gradient': "linear-gradient(135deg, #070d1b 0%, #0c162c 50%, #111e3b 100%)",
      }
    },
  },
  plugins: [],
}
