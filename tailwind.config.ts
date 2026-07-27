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
        sandstone: {
          50: "#FAF8F5",
          100: "#F4F0EA",
          200: "#EBE6DE",
          300: "#E4DFD7",
          400: "#D8D2C8",
          800: "#3A3834",
          900: "#1F1E1C",
        },
        obsidian: {
          900: "#0F0F10",
          800: "#161618",
          700: "#1E1E22",
          600: "#28282D",
        },
        bronze: {
          400: "#C8A87C",
          500: "#B8975A",
          600: "#9A7B56",
          700: "#7A6040",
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
