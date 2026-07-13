/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'emerald-green': '#0F5132',
        'gold': '#D3A237',
        'charcoal-bg': '#0F172A',
      },
    },
  },
  plugins: [],
};
