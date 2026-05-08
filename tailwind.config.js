/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lobby-pink': '#F4B6C2',
        'concierge-mint': '#A8D5BA',
        'elevator-mustard': '#F2C94C',
        'bellboy-cream': '#FFF5E1',
        'uniform-navy': '#2C3E6B',
      },
      fontFamily: {
        jost: ['Jost', 'sans-serif'],
        futura: ['Jost', 'Futura', 'Futura-Bold', 'Arial', 'sans-serif'],
        courier: ['"Courier Prime"', 'monospace'],
      },
    },
  },
  plugins: [],
}
