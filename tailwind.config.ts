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
        nexo: {
          bg: "#0B0D12",
          surface: "#171A21",
          surfaceHover: "#1D212B",
          text: "#F5F6F8",
          muted: "#858B98",
          accent: "#A3FF6F",
          accentHover: "#B6FF8C",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        subtle: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 30px rgba(0,0,0,0.35)",
        glow: "0 0 0 1px rgba(163,255,111,0.3), 0 8px 24px rgba(163,255,111,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
