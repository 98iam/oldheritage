import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#800000",
        "primary-light": "#9c2b2b",
        "background-light": "#FDFCF0",
        "background-light-alt": "#f8f5f5",
        "background-dark": "#230f0f",
        "text-main": "#181010",
        "text-sub": "#5a4a4a",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "serif": ["Playfair Display", "serif"],
      },
      borderRadius: { "DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px" },
    },
  },
  plugins: [
    forms,
    containerQueries,
  ],
}
