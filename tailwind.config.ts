import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', "system-ui", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      colors: {
        ink: "#111827",
        muted: "#4B5563",
        paper: "#FAF9F6",
        card: "#FFFFFF",
        line: "#E5E7EB",
        sand: "#F5EFE6",
        mist: "#EAF1F8",
        sage: "#EAF3EE",
        accentBtn: "#1D4ED8",
        accentHover: "#1E40AF",
      },
    },
  },
};

export default config;
