/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", lg: "2.5rem" },
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1200px" },
    },
    extend: {
      colors: {
        // Brend zelena: svetla za ispune i akcente, tamna za tekst i dugmad (dobar kontrast)
        "cool-green": "#12b504",
        "cool-green-dark": "#0a7d02",
        "cool-green-deeper": "#086301",
        // neutralna svetla pozadina (ranije svetlo zelena)
        mint: "#f1f5f9",
        // taksi zuta - akcent za ikone i detalje
        accent: "#f5b301",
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
