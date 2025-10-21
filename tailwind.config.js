/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Neo-Brutalism Color Palette
        brutal: {
          // Core colors
          black: "#000000",
          white: "#FFFFFF",

          // Primary colors with high contrast
          primary: "#FF006E",
          secondary: "#3A86FF",
          accent: "#FFBE0B",

          // System colors
          success: "#06FFA5",
          warning: "#FF8500",
          error: "#FF006E",
          info: "#3A86FF",

          // Additional colors for variety
          yellow: {
            500: "#FFBE0B",
          },

          // Neutral grays
          gray: {
            50: "#FAFAFA",
            100: "#F5F5F5",
            200: "#E5E5E5",
            300: "#D4D4D4",
            400: "#A3A3A3",
            500: "#737373",
            600: "#525252",
            700: "#404040",
            800: "#262626",
            900: "#171717",
          },
        },

        // Legacy glass colors for backward compatibility
        glass: {
          primary: "#6366F1",
          secondary: "#8B5CF6",
          accent: "#06B6D4",
          success: "#10B981",
          warning: "#F59E0B",
          error: "#EF4444",
          white: "#FFFFFF",
          black: "#0F172A",
          gray: {
            50: "#F8FAFC",
            100: "#F1F5F9",
            200: "#E2E8F0",
            300: "#CBD5E1",
            400: "#94A3B8",
            500: "#64748B",
            600: "#475569",
            700: "#334155",
            800: "#1E293B",
            900: "#0F172A",
          },
          blue: {
            50: "#EFF6FF",
            100: "#DBEAFE",
            200: "#BFDBFE",
            300: "#93C5FD",
            400: "#60A5FA",
            500: "#3B82F6",
            600: "#2563EB",
            700: "#1D4ED8",
            800: "#1E40AF",
            900: "#1E3A8A",
          },
          purple: {
            50: "#FAF5FF",
            100: "#F3E8FF",
            200: "#E9D5FF",
            300: "#D8B4FE",
            400: "#C084FC",
            500: "#A855F7",
            600: "#9333EA",
            700: "#7C3AED",
            800: "#6B21A8",
            900: "#581C87",
          },
          cyan: {
            50: "#ECFEFF",
            100: "#CFFAFE",
            200: "#A5F3FC",
            300: "#67E8F9",
            400: "#22D3EE",
            500: "#06B6D4",
            600: "#0891B2",
            700: "#0E7490",
            800: "#155E75",
            900: "#164E63",
          },
        },
      },
      fontFamily: {
        // Neo-Brutalism fonts
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "Consolas", "Monaco", "monospace"],
        display: ["Inter", "system-ui", "sans-serif"],
        brutal: ["Inter", "Arial Black", "system-ui", "sans-serif"],
      },
      backdropBlur: {
        xs: "2px",
        sm: "4px",
        md: "8px",
        lg: "16px",
        xl: "24px",
        "2xl": "40px",
        "3xl": "64px",
      },
      // Neo-Brutalism border widths
      borderWidth: {
        3: "3px",
        4: "4px",
        5: "5px",
        6: "6px",
        8: "8px",
      },

      boxShadow: {
        // Neo-Brutalism shadows
        "brutal-sm": "2px 2px 0px #000000",
        brutal: "4px 4px 0px #000000",
        "brutal-md": "6px 6px 0px #000000",
        "brutal-lg": "8px 8px 0px #000000",
        "brutal-xl": "12px 12px 0px #000000",
        "brutal-2xl": "16px 16px 0px #000000",

        // Colored brutal shadows
        "brutal-primary": "4px 4px 0px #FF006E",
        "brutal-secondary": "4px 4px 0px #3A86FF",
        "brutal-accent": "4px 4px 0px #FFBE0B",
        "brutal-success": "4px 4px 0px #06FFA5",
        "brutal-warning": "4px 4px 0px #FF8500",
        "brutal-error": "4px 4px 0px #FF006E",

        // Legacy glass shadows
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
        "glass-lg": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        "glass-xl": "0 35px 60px -12px rgba(0, 0, 0, 0.3)",
        "glass-2xl": "0 50px 100px -20px rgba(0, 0, 0, 0.25)",
        "glass-inner": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
        glow: "0 0 20px rgba(99, 102, 241, 0.5)",
        "glow-lg": "0 0 40px rgba(99, 102, 241, 0.6)",
        "glow-purple": "0 0 30px rgba(139, 92, 246, 0.5)",
        "glow-cyan": "0 0 25px rgba(6, 182, 212, 0.5)",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2s linear infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(99, 102, 241, 0.5)" },
          "100%": { boxShadow: "0 0 30px rgba(99, 102, 241, 0.8)" },
        },
      },
      backgroundImage: {
        "gradient-glass":
          "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)",
        "gradient-primary": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "gradient-secondary":
          "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        "gradient-accent": "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      },
    },
  },
  plugins: [],
};
