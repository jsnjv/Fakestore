
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        fontFamily: {
            sans: ['"Inter"', 'sans-serif'],
        },
    },
  },
  plugins: [
    require('daisyui'),
    require('tailwindcss-hero-patterns'),
  ],
  daisyui: {
    themes: ["light", "dark", "cupcake"],
  },
}
