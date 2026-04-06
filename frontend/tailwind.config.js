/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Sora", "system-ui", "sans-serif"],
      },
      colors: {
        hack: {
          deep: "#0f1117",
          panel: "#161b26",
          line: "#2a3142",
          accent: "#7c3aed",
          accent2: "#22d3ee",
        },
      },
    },
  },
  plugins: [],
};
