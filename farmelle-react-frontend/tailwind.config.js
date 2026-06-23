/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rose-pink': '#D8A7B1',
        'nude-beige': '#E9D8C7',
        'premium-white': '#F9F7F5',
        'elegant-gold': '#C7A36B',
        'deep-taupe': '#6E5B52'
      }
    },
  },
  plugins: [],
}
