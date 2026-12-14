import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#003986", dark: "#0E2244", cyan: "#09D9EB", light: "#C5E1FF", tint: "#F3F8FF", ink: "#050A1E", muted: "#4A5878" },
      },
      fontFamily: { sans: ["Manrope", "system-ui", "sans-serif"] },
      maxWidth: { site: "1240px" },
    },
  },
  plugins: [],
} satisfies Config;
