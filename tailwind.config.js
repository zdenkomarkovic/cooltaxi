/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brend zelena: svetla za ispune i akcente, tamna za tekst i dugmad (dobar kontrast)
        "cool-green": "#12b504",
        "cool-green-dark": "#0a7d02",
        "cool-green-deeper": "#086301",
        mint: "#f0fbef",
        ink: "#0f172a",
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(15, 23, 42, 0.15)",
      },
    },
  },
  plugins: [],
};
