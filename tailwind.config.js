/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace']
      },
      colors: {
        vault: {
          bg: '#F5F1E8', surface: '#FFFDF8', elevated: '#FFFFFF', border: '#E7E0D4',
          accent: '#7C6B55', accentHover: '#5F503E', ink: '#38362F', muted: '#817B70'
        }
      }
    }
  },
  plugins: []
};
