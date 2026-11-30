import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./providers/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          primary: "#38BDF8",
          soft: "#7DD3FC",
          deep: "#0284C7",
          champagne: "#BAE6FD",
        },
        celeste: {
          light: "#E0F2FE",
          soft: "#BAE6FD",
          primary: "#38BDF8",
          vibrant: "#0EA5E9",
          deep: "#0284C7",
          dark: "#0369A1",
        },
        ivory: "#F0F9FF",
        beige: {
          warm: "#E0F2FE",
        },
        brown: {
          soft: "#0369A1",
          deep: "#082F49",
        },
        charcoal: "#07152B",
        "soft-black": "#030A16",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #0284C7 0%, #38BDF8 50%, #7DD3FC 100%)",
        "gold-shimmer":
          "linear-gradient(90deg, transparent 0%, #7DD3FC 50%, transparent 100%)",
        "dark-luxury":
          "linear-gradient(135deg, #030A16 0%, #07152B 50%, #0B1E3B 100%)",
        "light-luxury":
          "linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 50%, #BAE6FD 100%)",
      },
      boxShadow: {
        "gold-soft": "0 4px 24px rgba(56, 189, 248, 0.2)",
        "gold-glow": "0 0 32px rgba(56, 189, 248, 0.35)",
        "dark-luxury": "0 8px 32px rgba(0, 0, 0, 0.6)",
        "card-light": "0 2px 16px rgba(56, 189, 248, 0.15)",
        "card-dark": "0 2px 16px rgba(0, 0, 0, 0.5)",
      },
      animation: {
        shimmer: "shimmer 2.5s infinite linear",
        "float-up": "floatUp 6s ease-in-out infinite",
        "pulse-gold": "pulseGold 3s ease-in-out infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        floatUp: {
          "0%, 100%": { transform: "translateY(0px)", opacity: "0.6" },
          "50%": { transform: "translateY(-20px)", opacity: "1" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(56, 189, 248, 0)" },
          "50%": { boxShadow: "0 0 0 8px rgba(56, 189, 248, 0.2)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        "in-expo": "cubic-bezier(0.95, 0.05, 0.795, 0.035)",
        "out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
        "1200": "1200ms",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "88": "22rem",
        "100": "25rem",
        "112": "28rem",
        "128": "32rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
