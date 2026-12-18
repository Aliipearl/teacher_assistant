import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: {
    navy: { DEFAULT: "#0B1F4B", 700: "#16306B", 100: "#E6EBF5" },
    gold: { DEFAULT: "#C9A227", 100: "#F6EBC4", 700: "#8F7313" },
    paper: "#F8F7F3",
  }, fontFamily: { sans: ["var(--font-tajawal)", "system-ui", "sans-serif"] } } },
  plugins: [],
};
export default config;
