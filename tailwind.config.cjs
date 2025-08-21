// tailwind.config.js
module.exports = {
  purge: [
    "./index.html", // Add this line for Vite
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: false,
  theme: {
    extend: {},
  },
  variants: {
    extend: {},
  },
  plugins: [],
}