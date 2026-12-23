import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "hsl(var(--color-white) / <alpha-value>)",
      blue: {
        100: "hsl(var(--color-blue-100) / <alpha-value>)",
        200: "hsl(var(--color-blue-200) / <alpha-value>)",
        300: "hsl(var(--color-blue-300) / <alpha-value>)",
        400: "hsl(var(--color-blue-400) / <alpha-value>)",
        500: "hsl(var(--color-blue-500) / <alpha-value>)",
        600: "hsl(var(--color-blue-600) / <alpha-value>)",
        700: "hsl(var(--color-blue-700) / <alpha-value>)",
        800: "hsl(var(--color-blue-800) / <alpha-value>)",
        900: "hsl(var(--color-blue-900) / <alpha-value>)",
      },
      grey: {
        50: "hsl(var(--color-grey-50) / <alpha-value>)",
        100: "hsl(var(--color-grey-100) / <alpha-value>)",
        200: "hsl(var(--color-grey-200) / <alpha-value>)",
        300: "hsl(var(--color-grey-300) / <alpha-value>)",
        400: "hsl(var(--color-grey-400) / <alpha-value>)",
        500: "hsl(var(--color-grey-500) / <alpha-value>)",
        600: "hsl(var(--color-grey-600) / <alpha-value>)",
        700: "hsl(var(--color-grey-700) / <alpha-value>)",
        800: "hsl(var(--color-grey-800) / <alpha-value>)",
        900: "hsl(var(--color-grey-900) / <alpha-value>)",
      },
      amber: {
        400: "hsl(var(--color-amber-400) / <alpha-value>)",
        500: "hsl(var(--color-amber-500) / <alpha-value>)",
        600: "hsl(var(--color-amber-600) / <alpha-value>)",
      },
    },
    fontFamily: {
      sans: [
        "var(--font-body)",
        "Roboto",
        "-apple-system",
        '"Segoe UI"',
        "Arial",
        "sans-serif",
      ],
      heading: [
        "var(--font-heading)",
        '"Barlow Semi Condensed"',
        "sans-serif",
      ],
    },
    fontSize: {
      12: ["12px", { lineHeight: "1.4" }],
      14: ["14px", { lineHeight: "1.5" }],
      16: ["16px", { lineHeight: "1.6" }],
      18: ["18px", { lineHeight: "1.5" }],
      20: ["20px", { lineHeight: "1.35" }],
      24: ["24px", { lineHeight: "1.2" }],
      30: ["30px", { lineHeight: "1.2" }],
      36: ["36px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      48: ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
    },
    fontWeight: {
      normal: "400",
      semibold: "600",
      bold: "700",
    },
    spacing: {
      0: "0px",
      4: "4px",
      8: "8px",
      12: "12px",
      16: "16px",
      24: "24px",
      32: "32px",
      48: "48px",
      64: "64px",
      96: "96px",
      128: "128px",
    },
    borderRadius: {
      none: "0px",
      DEFAULT: "6px",
      md: "6px",
    },
    boxShadow: {
      none: "none",
      1: "var(--shadow-1)",
      2: "var(--shadow-2)",
      3: "var(--shadow-3)",
      4: "var(--shadow-4)",
      5: "var(--shadow-5)",
    },
    maxWidth: {
      none: "none",
      full: "100%",
      prose: "65ch",
      container: "1200px",
    },
    extend: {
      transitionDuration: {
        150: "150ms",
      },
    },
  },
  plugins: [],
};

export default config;
