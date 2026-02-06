import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: {
          light: "var(--background-light)",
          dark: "var(--background-dark)",
          DEFAULT: "var(--background)",
        },
        foreground: {
          light: "var(--foreground-light)",
          dark: "var(--foreground-dark)",
          DEFAULT: "var(--foreground)",
        },
        accent: {
          light: "var(--accent-light)",
          DEFAULT: "var(--accent)",
        },
        secondary: "var(--secondary)",
        tertiary: "var(--tertiary)",
      },
      fontFamily: {
        mono: ["var(--font-geist-mono)"],
        sans: ["var(--font-montserrat)"],
        serif: ["var(--font-eb-garamond)"],
        handwritten: ["var(--font-qwitcher-grypen)"],
      },
    },
  },
  plugins: [],
} satisfies Config;
