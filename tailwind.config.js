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
          bg: '#090D16',
          surface: '#111827',
          elevated: '#182235',
          border: '#1F2A40',
          accent: '#6366F1',
          accentHover: '#4F46E5'
        }
      }
    }
  },
  plugins: []
};
