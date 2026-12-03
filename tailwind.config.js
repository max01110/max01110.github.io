/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        // Warm off-white page background (light mode)
        paper: '#faf9f6',
        // Warm charcoal backgrounds (dark mode)
        charcoal: {
          950: '#141312',
          900: '#1c1a18',
          800: '#262320',
        },
        // Navy accent: deep navy in light mode, soft muted blue in dark mode
        accent: {
          50: '#f0f4fa',
          100: '#dde6f3',
          200: '#bccde6',
          300: '#93add4',
          400: '#7896c8',
          500: '#4a6aa5',
          600: '#1f3d73',
          700: '#19325e',
          800: '#152a4e',
          900: '#12223f',
          950: '#0b1526',
        },
      },
      maxWidth: {
        content: '960px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
