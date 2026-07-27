import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        concrete: {
          50: "#F9F8F6",
          100: "#F2F1ED",
          200: "#E5E3DC",
          300: "#D6D4CB",
          400: "#B8B5AA",
          700: "#2B2C32",
          800: "#1C1D21",
          900: "#121316",
        },
        terracotta: {
          300: "#E89880",
          400: "#E07A5F",
          500: "#C85A32",
          600: "#B04B26",
          700: "#923B1C",
        },
      },
      fontFamily: {
        display: ["var(--font-syne)", "Syne", "sans-serif"],
        sans: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
        mono: ["var(--font-mono)", "Space Mono", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
