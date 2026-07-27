/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#0f172a",
          600: "#0a0e27",
          700: "#050812",
        },
        accent: "#06b6d4",
        primary: "#2563eb",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(37, 99, 235, 0.12)",
        glow: "0 0 40px rgba(6, 182, 212, 0.2)",
        "glow-blue": "0 0 30px rgba(37, 99, 235, 0.15)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
