import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: "#F9F7F2",
        sand: "#F2EDE4",
        linen: "#E8E1D5",
        espresso: "#1C1917",
        "espresso-muted": "#57504A",
        "espresso-soft": "#857B72",
        champagne: "#C5A059",
        "champagne-dark": "#A6823E",
        "champagne-light": "#DFC48C",
        emeraldLuxury: "#14533C",
        "emeraldLuxury-light": "#1E6F50",
      },
      fontFamily: {
        serif: [
          '"Cormorant Garamond"',
          "Georgia",
          "Cambria",
          '"Times New Roman"',
          "serif",
        ],
        sans: [
          '"Plus Jakarta Sans"',
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
      },
      boxShadow: {
        editorial: "0 20px 50px -24px rgba(28, 25, 23, 0.14)",
        "editorial-sm": "0 8px 28px -12px rgba(28, 25, 23, 0.08)",
        "gold-glow": "0 12px 32px -12px rgba(197, 160, 89, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
