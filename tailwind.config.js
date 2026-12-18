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
          bg: 'var(--vault-paper)', surface: 'var(--vault-surface)', elevated: 'var(--vault-glass-strong)', border: 'var(--vault-line)',
          accent: 'var(--vault-accent)', accentHover: 'var(--vault-accent)', ink: 'var(--vault-ink)', muted: 'var(--vault-muted)'
        }
      }
    }
  },
  plugins: []
};
