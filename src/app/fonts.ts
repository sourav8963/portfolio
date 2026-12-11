import localFont from "next/font/local";

// Geist, self-hosted. display "optional": on a slow first visit the metric-matched
// fallback stays for that page view instead of swapping mid-read (no layout shift);
// the font is preloaded, so normal connections get Geist on first paint.
export const GeistSans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "optional",
  adjustFontFallback: "Arial",
});

export const GeistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "optional",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "Liberation Mono", "monospace"],
});
