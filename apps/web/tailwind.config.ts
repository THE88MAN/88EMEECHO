import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0907",
          soft: "#16120E",
          mid: "#1C1611",
        },
        ivory: {
          DEFAULT: "#F2E8D5",
          muted: "#E4D6BE",
        },
        anthracite: {
          DEFAULT: "#2A241C",
          light: "#3A3228",
        },
        gold: {
          DEFAULT: "#C8922A",
          soft: "#D4A84B",
          deep: "#8A6418",
          vif: "#E0B04A",
        },
        parchment: {
          DEFAULT: "#F2E8D5",
          muted: "#E4D6BE",
        },
        crimson: {
          DEFAULT: "#B23A1E",
          soft: "#C85A3A",
        },
        terra: {
          DEFAULT: "#B23A1E",
        },
        indigo: {
          DEFAULT: "#1F2A6B",
        },
        terre: {
          DEFAULT: "#2C241C",
        },
        ambre: {
          DEFAULT: "#C8922A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        condensed: ["var(--font-condensed)", "Impact", "sans-serif"],
        carton: ["var(--font-carton)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      maxWidth: {
        salle: "78rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "echo-wave": {
          "0%": { transform: "scale(0.92)", opacity: "0.35" },
          "70%": { transform: "scale(1.08)", opacity: "0.08" },
          "100%": { transform: "scale(1.16)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s ease-out both",
        "fade-in": "fade-in 1.2s ease-out both",
        "echo-wave": "echo-wave 8s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
