import { Bodoni_Moda, Great_Vibes, Lora, Tiro_Devanagari_Hindi } from "next/font/google";
import localFont from "next/font/local";

/* ---------- Latin and Devanagari (Google Fonts, self-hosted by next/font) ---------- */

const script = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const display = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const body = Lora({
  variable: "--font-body",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const deva = Tiro_Devanagari_Hindi({
  variable: "--font-deva",
  subsets: ["devanagari"],
  weight: "400",
  preload: false,
});

/*
 * ---------- Gujarati ----------
 * The Gujarati subsets of Farsan, Noto Serif Gujarati and Rasa (all SIL Open Font License),
 * downloaded from Google Fonts into app/_fonts. They are local so each face can carry
 * `size-adjust`, which sets Gujarati letters at the same optical size as the Latin face
 * they stand in for, without touching any font-size in the stylesheets.
 * Each face is limited to the Gujarati block (the range Google Fonts uses for this subset).
 * next/font reads these options at build time, so the values must be literals.
 */
const guScript = localFont({
  src: "../_fonts/farsan-gujarati.woff2",
  weight: "400",
  variable: "--font-gu-script",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+0951-0952, U+0964-0965, U+0A80-0AFF, U+200C-200D, U+20B9, U+25CC, U+A830-A839" },
    { prop: "size-adjust", value: "96%" },
  ],
});

const guDisplay = localFont({
  src: "../_fonts/noto-serif-gujarati.woff2",
  weight: "100 900",
  variable: "--font-gu-display",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+0951-0952, U+0964-0965, U+0A80-0AFF, U+200C-200D, U+20B9, U+25CC, U+A830-A839" },
    { prop: "size-adjust", value: "112%" },
  ],
});

const guBody = localFont({
  src: "../_fonts/rasa-gujarati.woff2",
  weight: "300 700",
  variable: "--font-gu-body",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+0951-0952, U+0964-0965, U+0A80-0AFF, U+200C-200D, U+20B9, U+25CC, U+A830-A839" },
    { prop: "size-adjust", value: "114%" },
  ],
});

/** Class names that define every font variable; put them on <html>. */
export const fontVariables = [script, display, body, deva, guScript, guDisplay, guBody]
  .map((f) => f.variable)
  .join(" ");
