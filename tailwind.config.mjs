/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: { marinho: '#132238', marfim: '#FAF7F0', 'dourado-fosco': '#A98A55', cinza: '#68717D' },
      fontFamily: { serif: ['Libre Baskerville', 'Georgia', 'serif'], sans: ['Source Sans 3', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};