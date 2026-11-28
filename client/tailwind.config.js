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
        space: {
          950: '#030508',
          900: '#05070B',
          800: '#0B1018',
          700: '#111827',
          600: '#1E293B',
          border: 'rgba(0, 217, 255, 0.15)',
          glow: 'rgba(0, 217, 255, 0.25)'
        },
        cyan: {
          DEFAULT: '#00D9FF',
          glow: 'rgba(0, 217, 255, 0.35)',
          dim: '#0095b3'
        },
        blue: {
          deep: '#3867FF',
          glow: 'rgba(56, 103, 255, 0.35)'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      }
    },
  },
  plugins: [],
}
