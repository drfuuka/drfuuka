import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0A0B",
          raised: "#111012",
          sunken: "#060607",
          veil: "#161518",
        },
        bone: {
          DEFAULT: "#F0ECE5",
          dim: "#ADA69C",
          faint: "#726C64",
          downplayed: "#3D3B3C",
        },
        brass: {
          DEFAULT: "#D4A857",
          soft: "#EBD3A0",
          light: "#F5E7C6",
          deep: "#8E6B28",
          shadow: "#5C4416",
        },
        hairline: "rgba(237, 233, 227, 0.12)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3.25rem, 11vw, 10.5rem)", { lineHeight: "0.88", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.5rem, 7vw, 6rem)", { lineHeight: "0.94", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(2rem, 4.5vw, 3.5rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        eyebrow: ["0.6875rem", { lineHeight: "1", letterSpacing: "0.22em" }],
      },
      spacing: {
        gutter: "clamp(1.25rem, 5vw, 6rem)",
        section: "clamp(6rem, 14vh, 11rem)",
      },
      maxWidth: {
        shell: "96rem",
        prose: "62ch",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
        swift: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        "grain-shift": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "20%": { transform: "translate(-3%, 2%)" },
          "40%": { transform: "translate(2%, -3%)" },
          "60%": { transform: "translate(-2%, -2%)" },
          "80%": { transform: "translate(3%, 3%)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
      },
      animation: {
        "grain-shift": "grain-shift 8s steps(5) infinite",
        marquee: "marquee 42s linear infinite",
        "marquee-reverse": "marquee-reverse 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
