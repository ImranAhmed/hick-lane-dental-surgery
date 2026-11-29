/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A2A33",
          deep: "#061C22",
          soft: "#355560",
          mute: "#5F7C86",
        },
        teal: {
          DEFAULT: "#0E8A8C",
          bright: "#14A3A3",
          deep: "#0A6468",
          soft: "#CFEBE8",
          mist: "#EAF6F4",
        },
        cream: {
          DEFAULT: "#FBF8F3",
          warm: "#F4EEE4",
        },
        coral: {
          DEFAULT: "#FF7A59",
          deep: "#E85F3D",
          soft: "#FFE4DB",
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
          '"Fraunces Variable"',
          "ui-serif",
          "Georgia",
          "Cambria",
          "serif",
        ],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(10,42,51,0.04), 0 12px 32px -12px rgba(10,42,51,0.14)",
        lift: "0 2px 4px rgba(10,42,51,0.05), 0 24px 56px -16px rgba(10,42,51,0.28)",
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 30px 80px -20px rgba(20,163,163,0.45)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseDot: {
          "0%": { boxShadow: "0 0 0 0 rgba(34,197,94,0.55)" },
          "70%": { boxShadow: "0 0 0 8px rgba(34,197,94,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(34,197,94,0)" },
        },
      },
      animation: {
        rise: "rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "pulse-dot": "pulseDot 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
