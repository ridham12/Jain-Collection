import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        matte: "#0A0A0A",
        charcoal: "#111111",
        warmblack: "#151515",
        ivory: "#F4EFE6",
        beige: "#CBB79A",
        champagne: "#D8C5A5",
        gold: "#A67C52",
        bronze: "#8C6239",
        emerald: "#0F3D2E"
      },
      fontFamily: {
        serif: ["var(--font-display)", "Cormorant Garamond", "serif"],
        sans: ["var(--font-body)", "Inter", "sans-serif"]
      },
      boxShadow: {
        "bronze-glow": "0 26px 80px rgba(166, 124, 82, 0.18)",
        "black-veil": "0 34px 120px rgba(0, 0, 0, 0.55)"
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.19, 1, 0.22, 1)"
      },
      backgroundImage: {
        "grain-soft":
          "radial-gradient(circle at 10% 10%, rgba(216,197,165,0.13), transparent 22%), radial-gradient(circle at 90% 20%, rgba(15,61,46,0.18), transparent 24%)"
      }
    }
  },
  plugins: []
};

export default config;
