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
        text: "#0d0a10",
        primary: "#f3e8ff", // purple-100
        secondary: "#e9d5ff", // purple-200
        tertiary: "#d8b4fe", // purple-300
        accent: "#8b5cf6", // violet-500
      },
      fontFamily: {
        mono: ["var(--font-geist-mono)"],
        sans: ["var(--font-montserrat)"],
        serif: ["var(--font-eb-garamond)"],
      },
    },
  },
  plugins: [
    require("tailwind-typewriter")({
      wordsets: {
        character: {
          words: ["stranger", "human", "_______"],
          caretColor: "var(--accent)",
          writeSpeed: 0.1,
          pauseBetween: 2,
          repeat: 0,
        },
      },
    }),
  ],
} satisfies Config;
