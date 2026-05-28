import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDFBF8",
          100: "#F8F4EE",
          200: "#EDE6DC",
          300: "#DDD3C6",
        },
        ink: {
          DEFAULT: "#2C2825",
          soft: "#4A4541",
          muted: "#7A736C",
          faint: "#A39B92",
        },
        accent: {
          DEFAULT: "#9A7B6A",
          light: "#B89A88",
          dark: "#7D6354",
          pale: "#F0E8E2",
        },
        line: {
          green: "#06C755",
          dark: "#05A847",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-noto-sans-jp)",
          "Hiragino Sans",
          "sans-serif",
        ],
        serif: ["var(--font-noto-serif-jp)", "Georgia", "serif"],
      },
      letterSpacing: {
        widestish: "0.2em",
        wideish: "0.12em",
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(44, 40, 37, 0.08)",
        card: "0 8px 40px -12px rgba(44, 40, 37, 0.12)",
        float: "0 12px 48px -8px rgba(44, 40, 37, 0.18)",
      },
      backgroundImage: {
        "hero-overlay":
          "linear-gradient(180deg, rgba(44,40,37,0.15) 0%, rgba(44,40,37,0.05) 35%, rgba(44,40,37,0.55) 100%)",
        "section-fade": "linear-gradient(180deg, #FDFBF8 0%, #F8F4EE 100%)",
      },
      animation: {
        "fade-up": "fadeUp 1s ease-out forwards",
        "fade-in": "fadeIn 1.2s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
