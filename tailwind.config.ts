import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0A0D13",
          900: "#0F1319",
          800: "#151A23",
          700: "#1C222E",
          600: "#2A3140",
        },
        mist: {
          400: "#5B6478",
          300: "#8890A0",
          200: "#B4BAC7",
          100: "#E7E9EE",
        },
        signal: {
          up: "#3ED598",
          down: "#FF6161",
          amber: "#F0A93E",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(240,169,62,0.06), transparent 60%)",
      },
    },
  },
  plugins: [],
};
export default config;
