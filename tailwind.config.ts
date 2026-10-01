import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

// Scales every Tailwind text size (text-sm, text-xl, ...) by the same factor so
// the whole site's type grows together without touching spacing or layout.
const TEXT_SCALE = 1.125;

const scaleRem = (value: string) =>
  value.endsWith("rem") ? `${+(parseFloat(value) * TEXT_SCALE).toFixed(4)}rem` : value;

const scaledFontSize = Object.fromEntries(
  Object.entries(defaultTheme.fontSize).map(([name, [size, options]]) => {
    const { lineHeight } = options as { lineHeight?: string };
    return [name, [scaleRem(size), { lineHeight: lineHeight ? scaleRem(lineHeight) : undefined }]];
  }),
);

export default {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontSize: scaledFontSize,
      fontFamily: {
        sans: [
          '"Iowan Old Style"',
          '"Newsreader Variable"',
          '"Palatino Linotype"',
          '"Book Antiqua"',
          "Georgia",
          "serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          '"Liberation Mono"',
          '"Courier New"',
          "monospace",
        ],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        secondary: "var(--secondary)",
        tertiary: "var(--tertiary)",
        border: "var(--border)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
