import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Great_Vibes, Lora, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Sagar & Hemanshi · 13 February 2027",
  description:
    "You are invited to the wedding celebrations of Sagar and Hemanshi in Udaipur, 11–14 February 2027.",
  openGraph: {
    title: "Sagar & Hemanshi are getting married",
    description: "Four days of haldi, mehendi, sangeet and pheras in Udaipur, 11–14 February 2027.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3d4626",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${script.variable} ${display.variable} ${body.variable} ${deva.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
