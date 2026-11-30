import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm Indian palette: cream → sandalwood → soft skin/peach-beige
        ivory: { DEFAULT: "#f8ecdc", deep: "#f1dcc3" },
        champagne: "#e9cfae",
        gold: { DEFAULT: "#c9a227", bright: "#d4af37", deep: "#a07e1f" },
        maroon: "#7b2d26",
        ink: "#2b2420",
      },
      keyframes: {
        "scroll-cue": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(200%)" },
        },
      },
      animation: {
        "scroll-cue": "scroll-cue 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite",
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
