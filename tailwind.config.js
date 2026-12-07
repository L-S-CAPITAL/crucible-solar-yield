/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        crucible: {
          orange: "#ff6b1a",
          amber: "#ffb020",
          dark: "#0a0a0a",
          card: "#141414",
        },
      },
    },
  },
  plugins: [],
};
