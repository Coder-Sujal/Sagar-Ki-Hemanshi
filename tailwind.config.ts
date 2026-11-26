import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: "#fdfbf7", deep: "#f6efe3" },
        champagne: "#f0e6d2",
        gold: { DEFAULT: "#c9a227", bright: "#d4af37", deep: "#a07e1f" },
        maroon: "#7b2d26",
        ink: "#2b2420",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "ui-serif", "Georgia", "serif"],
        script: ["var(--font-great-vibes)", "cursive"],
        sans: ["var(--font-mulish)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
