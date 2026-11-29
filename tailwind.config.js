/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Palette taken from the toothbrush photo: flat mustard, orange and mint.
      colors: {
        ink: {
          DEFAULT: "#1B1503",
          deep: "#120E02",
          soft: "#33290A",
          mute: "#483F14",
        },
        sun: {
          DEFAULT: "#D9AE00",
          deep: "#BE9700",
          soft: "#E8C640",
          pale: "#FDF5D3",
        },
        tangerine: {
          DEFAULT: "#EE6A00",
          deep: "#D25A00",
          soft: "#FFD6B3",
        },
        mint: {
          DEFAULT: "#8CCBA5",
          deep: "#6DB58C",
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans Variable"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          '"Bricolage Grotesque Variable"',
          '"Plus Jakarta Sans Variable"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        // Flat design: no card shadows. `lift` is only for floating labels.
        soft: "none",
        lift: "0 10px 24px -12px rgba(60,40,0,0.4)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseDot: {
          "0%": { boxShadow: "0 0 0 0 rgba(34,197,94,0.55)" },
          "70%": { boxShadow: "0 0 0 8px rgba(34,197,94,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(34,197,94,0)" },
        },
      },
      animation: {
        rise: "rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pulse-dot": "pulseDot 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
