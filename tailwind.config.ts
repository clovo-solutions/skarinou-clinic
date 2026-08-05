import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette — used exactly as specified.
        brand: {
          blue: "#0B63F6",       // Primary Blue
          blueSoft: "#1A73FF",   // Secondary Blue
          lime: "#C7F34A",       // Accent Lime
        },
        background: "#F5F5F3",
        ink: "#0A0A0A",          // Black
        muted: "#6B7280",        // Gray
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",     // 32px
        "5xl": "2.5rem",   // 40px — signature large rounded sections
        "6xl": "3rem",     // 48px
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(10, 10, 10, 0.18)",
        float: "0 30px 80px -24px rgba(11, 99, 246, 0.35)",
        card: "0 12px 40px -16px rgba(10, 10, 10, 0.16)",
        lift: "0 40px 90px -30px rgba(10, 10, 10, 0.28)",
      },
      maxWidth: {
        edge: "84rem", // 1344px editorial container
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "blob-drift": {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -40px) scale(1.08)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.96)" },
        },
        // Heart-monitor sweep: a short lit segment travels the ECG path.
        "ecg-sweep": {
          from: { strokeDashoffset: "100" },
          to: { strokeDashoffset: "0" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-slow": "marquee 60s linear infinite",
        "blob-drift": "blob-drift 18s ease-in-out infinite",
        "ecg-sweep": "ecg-sweep 3.4s linear infinite",
        // Slow, seamless rotation for the circular badge (uses the built-in
        // `spin` keyframe: rotate 0 -> 360deg).
        "spin-slow": "spin 20s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
