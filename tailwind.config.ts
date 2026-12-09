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
        heading: ['"Instrument Sans"', '"Noto Sans Devanagari"', "system-ui", "-apple-system", "sans-serif"],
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
        // Controlled Technology Palette Tokens
        light: {
          bg: "#F7F9FF",
          alt: "#EDF1FC",
          card: "#FFFFFF",
          text: "#15203A",
          muted: "#52617B",
          border: "#D9E1F1",
          primary: "#5146E5",
          primaryHover: "#4338CA",
          accent: "#087C8B",
        },
        dark: {
          bg: "#080C18",
          alt: "#10172A",
          card: "#151E33",
          text: "#F4F7FF",
          muted: "#B6C2D9",
          border: "#2B3853",
          primary: "#635BFF",
          primaryHover: "#5146E5",
          accent: "#62DDEB",
        },
      },
      borderRadius: {
        lg: "8px",
        xl: "12px",
        "2xl": "16px",
        "3xl": "20px",
      },
      boxShadow: {
        subtle: "0 1px 2px 0 rgba(21, 32, 58, 0.05)",
        card: "0 8px 24px -6px rgba(21, 32, 58, 0.06), 0 1px 3px 0 rgba(21, 32, 58, 0.04)",
        dropdown: "0 16px 36px -8px rgba(8, 12, 24, 0.16)",
        artwork: "0 24px 60px -15px rgba(8, 12, 24, 0.45)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
