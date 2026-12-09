import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1240px" },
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
        // Warm Beige & Deep Maroon Palette
        light: {
          bg: "#FBF3EB",
          alt: "#F1E2D6",
          card: "#FFFCF8",
          text: "#302125",
          muted: "#705D60",
          border: "#DDC7C1",
          primary: "#70283D",
          primaryHover: "#561D2E",
          accent: "#C58F95",
        },
        dark: {
          bg: "#191214",
          alt: "#24191D",
          card: "#2D2025",
          text: "#FFF5EE",
          muted: "#D1BDBF",
          border: "#50363F",
          primary: "#F0D5C4",
          primaryHover: "#E5C1AB",
          accent: "#D6A0AB",
        },
      },
      borderRadius: {
        lg: "8px",
        xl: "12px",
        "2xl": "16px",
        "3xl": "20px",
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(48, 33, 37, 0.05)",
        card: "0 8px 24px -8px rgba(48, 33, 37, 0.07), 0 1px 3px 0 rgba(48, 33, 37, 0.04)",
        dropdown: "0 14px 32px -8px rgba(48, 33, 37, 0.14)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
