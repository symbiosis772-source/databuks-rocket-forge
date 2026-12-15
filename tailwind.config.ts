import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        heading: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        navy: {
          DEFAULT: "#0A1F44",
          950: "#051126",
          900: "#0A1F44",
          800: "#122B5B",
          700: "#1D3B75",
        },
        electric: {
          DEFAULT: "#007CC3",
          600: "#0069A6",
          500: "#007CC3",
          400: "#38BDF8",
        },
        warm: {
          DEFAULT: "#C84B18",
          hover: "#AC3F12",
          light: "#FFF3EE",
        },
        surface: {
          light: "#FFFFFF",
          muted: "#F4F6FA",
          dark: "#071226",
          cardDark: "#0E1D3B",
        },
      },
      boxShadow: {
        enterprise: "0 12px 36px -12px rgba(10, 31, 68, 0.12)",
        card: "0 4px 20px -6px rgba(10, 31, 68, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
