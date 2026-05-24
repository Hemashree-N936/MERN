/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          500: '#aa3bff',
          600: '#9333ea',
          700: '#7e22ce',
          900: '#581c87',
        },
      },
      fontFamily: {
        sans: ["system-ui", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["ui-monospace", "Consolas", "monospace"],
      },
      fontSize: {
        base: "18px",
      },
      lineHeight: {
        relaxed: "145%",
      },
      letterSpacing: {
        wide: "0.18px",
      },
      boxShadow: {
        custom: "rgba(0, 0, 0, 0.1) 0 10px 15px -3px, rgba(0, 0, 0, 0.05) 0 4px 6px -2px",
      },
    },
  },
  plugins: [],
  darkMode: "class",
}
