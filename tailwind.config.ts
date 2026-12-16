import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      fontFamily: {
        sans: ['"Instrument Sans"', '"Noto Sans Devanagari"', "system-ui", "-apple-system", "sans-serif"],
        heading: ['"Space Grotesk"', '"Instrument Sans"', '"Noto Sans Devanagari"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Deep Forest, Warm Porcelain & Precise Mint Palette
        light: {
          bg: "#F5F2E9",
          alt: "#EDE9DE",
          card: "#FFFEFA",
          text: "#0B1513",
          muted: "#52605B",
          border: "#D7DFD8",
          primary: "#0B1513",
          primaryHover: "#162925",
          accent: "#146B58",
        },
        dark: {
          bg: "#0B1513",
          alt: "#0E1B18",
          card: "#12221E",
          text: "#F5F2E9",
          muted: "#B1C7BE",
          border: "#2F4940",
          primary: "#B3F5DA",
          primaryHover: "#9CECD0",
          accent: "#B3F5DA",
        },
      },
      borderRadius: {
        lg: "8px",
        xl: "12px",
        "2xl": "14px",
        "3xl": "18px",
      },
      boxShadow: {
        subtle: "0 1px 2px 0 rgba(11, 21, 19, 0.05)",
        card: "0 6px 18px -6px rgba(11, 21, 19, 0.07), 0 1px 2px 0 rgba(11, 21, 19, 0.04)",
        dropdown: "0 14px 32px -8px rgba(11, 21, 19, 0.16)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
