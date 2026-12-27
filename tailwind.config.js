/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#C0392B",
          50: "#fdf3f2",
          100: "#fbe5e4",
          500: "#c0392b",
          600: "#a93226",
          700: "#922b21",
        },
      },
      fontFamily: {
        display: ["system-ui", "sans-serif"],
        sans: ["system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}