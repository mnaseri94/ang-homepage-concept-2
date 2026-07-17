import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAF9F6",
        ink: {
          DEFAULT: "#15140F",
          soft: "#3A382F",
        },
        line: "#DEDAD0",
        petrol: {
          DEFAULT: "#31463F",
          light: "#4C6960",
        },
        sand: "#C7BFAE",
      },
      fontFamily: {
        head: ["var(--font-head)", "Helvetica", "Arial", "sans-serif"],
        body: ["var(--font-body)", "Helvetica", "Arial", "sans-serif"],
      },
      maxWidth: {
        content: "1480px",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
