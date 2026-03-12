import defaultTheme from "tailwindcss/defaultTheme";
import config from "./src/utils/config";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    screens: {
      "3xs": "350px",
      "2xs": "400px",
      xs: "475px",
      ...defaultTheme.screens,
    },
    extend: {
      fontFamily: {
        sketch: ["CabinSketch", ...defaultTheme.fontFamily.mono],
        sans: ["Rowdies", ...defaultTheme.fontFamily.sans],
      },
      animation: {
        "meteor-effect": "meteor 5s linear infinite",
      },
      keyframes: {
        meteor: {
          "0%": { transform: "rotate(215deg) translateX(0)", opacity: "1" },
          "70%": { opacity: "1" },
          "100%": {
            transform: "rotate(215deg) translateX(-500px)",
            opacity: "0",
          },
        },
      },
      colors: {
        cyan: {
          50: '#f0fdff',
          100: '#ccfbff',
          200: '#a5f7ff',
          300: '#67efff',
          400: '#22e4ff',
          500: '#00d4ff',
          600: '#00b4e8',
          700: '#0095c7',
          800: '#0079a3',
          900: '#006387',
          950: '#003d57',
        },
      },
    },
  },
  plugins: [require("daisyui"), require("@tailwindcss/typography")],
  daisyui: {
    themes: [
      "dark",
      "black",
      {
        black: {
          ...require("daisyui/src/theming/themes")["black"],
          primary: "#00d4ff",
          "primary-focus": "#00b4e8",
          "primary-content": "#000000",
          secondary: "#0095c7",
          accent: "#22e4ff",
          "neutral-content": "#ffffff",
          "base-100": "#000000",
          "base-200": "#0a0a0a",
          "base-300": "#141414",
          "--rounded-btn": "1.9rem",
          "--tab-border": "2px",
          "--tab-radius": ".7rem",
        },
      },
      config.theme,
    ],
  },
};
