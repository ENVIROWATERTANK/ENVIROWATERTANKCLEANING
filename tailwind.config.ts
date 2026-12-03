import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { navy: "#0B2540", deep: "#071A2E", leaf: "#1F9D63", mint: "#E7F6EE", mist: "#F4F8FB" },
    fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
  } },
  plugins: [],
};
export default config;
