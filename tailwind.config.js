/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rail-dark': '#0f172a',    // Night sky / Dark tunnel
        'rail-light': '#f8fafc',   // Shinkansen body
        'rail-accent': '#eab308',  // Warning line / Gold
      },
      animation: {
        'train-shake': 'shake 0.5s infinite',
        'landscape-scroll': 'scroll 20s linear infinite',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(1px)' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}
