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
        indigoDusk: "var(--indigo-dusk)",
        marbleIvory: "var(--marble-ivory)",
        marigold: "var(--marigold)",
        peacockTeal: "var(--peacock-teal)",
        sindoorMaroon: "var(--sindoor-maroon)",
        goldLeaf: "var(--gold-leaf)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;

