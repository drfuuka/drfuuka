import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.ts",
  ],
  theme: {
    extend: {
      // Taken from the films: the plum outline every character is drawn with,
      // and the three colours of the DoctorTale palette.
      colors: {
        ink: { DEFAULT: "#17111F", soft: "#2A2236" },
        paper: "#FFFFFF",
        mist: { DEFAULT: "#ECEAF3", deep: "#D6D2E2" },
        haze: "#B9B2C6",
        slate: "#5A5168",
        night: "#0E0A15",
        sun: "#FFC629",
        tomato: "#E5412D",
        royal: { DEFAULT: "#1F4FD8", deep: "#173DAB", light: "#3F6BEA" },
        ledger: { DEFAULT: "#06120D", raised: "#0D1F17", bright: "#6FE3A5" },
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      fontSize: {
        "head-xl": ["clamp(3.5rem, 10.5vw, 11rem)", { lineHeight: "0.92", letterSpacing: "-0.015em" }],
        "head-lg": ["clamp(3rem, 7.6vw, 7.75rem)", { lineHeight: "0.92", letterSpacing: "-0.012em" }],
        "head-md": ["clamp(2rem, 3.8vw, 3.75rem)", { lineHeight: "0.95", letterSpacing: "-0.01em" }],
        lead: ["clamp(1.125rem, 1.5vw, 1.5rem)", { lineHeight: "1.4" }],
      },
      spacing: {
        gutter: "clamp(1.25rem, 4.4vw, 5rem)",
        section: "clamp(5rem, 11vw, 10rem)",
        bar: "2.75rem",
      },
      maxWidth: { shell: "104rem", prose: "38rem" },
      transitionTimingFunction: { out: "cubic-bezier(0.2, 0.9, 0.25, 1)" },
    },
  },
  plugins: [],
};

export default config;
