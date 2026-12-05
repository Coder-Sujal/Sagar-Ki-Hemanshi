import type { Config } from "tailwindcss";

/*
 * The site is styled with CSS modules and the tokens in app/globals.css.
 * Tailwind supplies the base reset and is mapped to the same tokens,
 * so utilities like `text-olive` or `font-script` match the design if you reach for them.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: "var(--paper)", 2: "var(--paper-2)" },
        card: "var(--card)",
        ink: { DEFAULT: "var(--ink)", soft: "var(--ink-soft)" },
        olive: { DEFAULT: "var(--olive)", deep: "var(--olive-deep)" },
        sage: "var(--sage)",
        blush: "var(--blush)",
        rani: "var(--rani)",
        marigold: "var(--marigold)",
        gold: { DEFAULT: "var(--gold)", light: "var(--gold-light)" },
        cream: "var(--cream)",
        line: "var(--line)",
      },
      fontFamily: {
        script: ["var(--script)"],
        display: ["var(--display)"],
        body: ["var(--body)"],
        deva: ["var(--deva)"],
      },
    },
  },
  plugins: [],
};

export default config;
