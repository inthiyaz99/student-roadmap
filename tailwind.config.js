/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F5F6F8",
        section: "#FAFAFB",
        primary: "#667EEA",
        secondary: "#E8EDFF",
        card: "#FFFFFF",
        border: "#E5E7EB",
        ink: "#1F2937",
        muted: "#64748B"
      },
      boxShadow: {
        soft: "0 10px 24px rgba(31, 41, 55, 0.045)",
        card: "0 5px 16px rgba(31, 41, 55, 0.04)"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};
