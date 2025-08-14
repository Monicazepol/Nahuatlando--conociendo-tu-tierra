import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Custom color palette for NAHUATLANDO
        primary: {
          50: "#f0f9ff", // Very light blue
          100: "#e0f2fe", // Light blue
          200: "#bae6fd", // Lighter blue
          300: "#7dd3fc", // Light blue
          400: "#38bdf8", // Medium blue
          500: "#0ea5e9", // Blue (main)
          600: "#0284c7", // Darker blue
          700: "#0369a1", // Dark blue
          800: "#075985", // Very dark blue
          900: "#0c4a6e", // Darkest blue
        },
        secondary: {
          50: "#fefce8", // Very light yellow
          100: "#fef9c3", // Light yellow
          200: "#fef08a", // Lighter yellow
          300: "#fde047", // Light yellow
          400: "#facc15", // Medium yellow
          500: "#eab308", // Yellow (main)
          600: "#ca8a04", // Darker yellow
          700: "#a16207", // Dark yellow
          800: "#854d0e", // Very dark yellow
          900: "#713f12", // Darkest yellow
        },
        accent: {
          50: "#f0fdf4", // Very light green
          100: "#dcfce7", // Light green
          200: "#bbf7d0", // Lighter green
          300: "#86efac", // Light green
          400: "#4ade80", // Medium green
          500: "#22c55e", // Green (main)
          600: "#16a34a", // Darker green
          700: "#15803d", // Dark green
          800: "#166534", // Very dark green
          900: "#14532d", // Darkest green
        },
        // Alternative color schemes you can use:

        // Purple theme
        purple: {
          50: "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#a855f7",
          600: "#9333ea",
          700: "#7c3aed",
          800: "#6b21a8",
          900: "#581c87",
        },

        // Orange theme (current)
        orange: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
        },

        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
