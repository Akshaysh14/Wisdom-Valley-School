/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}", "./src/**/*.html", "./src/**/*.ts"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#004EB3',
          dark: '#003d8f',
        },
        text: {
          primary: '#354964',
          secondary: '#3E5070',
        },
        background: {
          badge: '#D8E9FF',
        }
      },
      fontFamily: {
        outfit: ['Outfit', '-apple-system', 'Roboto', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
