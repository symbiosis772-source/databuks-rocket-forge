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
        // Light-First Warm Ivory, Pale Sky Blue & Indigo Palette
        light: {
          bg: "#FAF8F3",
          alt: "#E4EFFA",
          periwinkle: "#EBEAFC",
          card: "#FFFFFF",
          text: "#202640",
          muted: "#505B72",
          border: "#D6DDEA",
          primary: "#3D429D",
          primaryHover: "#30347E",
          accent: "#3D429D",
        },
        dark: {
          bg: "#14182A",
          alt: "#1A2036",
          card: "#1E253C",
          text: "#FAF8F3",
          muted: "#B8C3DC",
          border: "#313C59",
          primary: "#C8CBFF",
          primaryHover: "#DCE0FF",
          accent: "#C8CBFF",
        },
      },
      borderRadius: {
        lg: "8px",
        xl: "12px",
        "2xl": "14px",
        "3xl": "18px",
      },
      boxShadow: {
        subtle: "0 1px 2px 0 rgba(32, 38, 64, 0.05)",
        card: "0 6px 18px -6px rgba(32, 38, 64, 0.08), 0 1px 2px 0 rgba(32, 38, 64, 0.04)",
        dropdown: "0 14px 32px -8px rgba(32, 38, 64, 0.14)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
