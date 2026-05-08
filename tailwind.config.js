/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#FDFBF7',
        'beige': '#F5E6D3',
        'dark-navy': '#0A1128',
        'soft-pink': '#F4B6C2',
        'warm-yellow': '#E6C200',
        'gold': '#D4AF37',
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        jakarta: ['var(--font-jakarta)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
