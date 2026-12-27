import type { Config } from "tailwindcss";

const config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // GoMobi
        blue: { DEFAULT: "#024293", deep: "#01306D" },
        cream: "#FFF7D7",
        night: "#04183A",
        play: "#FFC82E",
        // Savannah Survival
        sun: "#F5832A",
        ember: "#1E0A03",
        // Harbor City
        bay: "#0C1335",
        ice: "#A9DBFF",
      },
      fontFamily: {
        sans: ["var(--font-sofia)", "system-ui", "sans-serif"],
        display: ["var(--font-sofia-condensed)", "Arial Narrow", "sans-serif"],
        slab: ["var(--font-rokkitt)", "Rockwell", "serif"],
      },
      maxWidth: { page: "88rem" },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
