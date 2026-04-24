import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      colors: {
        accent: {
          DEFAULT: "#34d399",
          2: "#60a5fa",
          3: "#c084fc",
          soft: "rgba(52, 211, 153, 0.12)",
        },
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 9vw, 7.5rem)", { lineHeight: "0.95" }],
        "display-lg": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.02" }],
        "display-md": ["clamp(2rem, 4.5vw, 3.25rem)", { lineHeight: "1.08" }],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.2)" },
        },
        flow: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 1s ease-out both",
        "pulse-dot": "pulse-dot 2.2s ease-in-out infinite",
        flow: "flow 3s ease-in-out infinite",
        "float-slow": "float-slow 4s ease-in-out infinite",
        shimmer: "shimmer 5s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
