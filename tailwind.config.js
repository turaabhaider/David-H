/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        matte: "#070708",
        charcoal: "#111215",
        inkcard: "#17191E",
        offwhite: "#F5F6F8",
        silvermuted: "#A3A8B3",
        crimson: "#9E1B2B",
        crimsonbright: "#C42337",
        inkborder: "#262A33",
      },
      fontFamily: {
        heading: ["'Cinzel'", "'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};