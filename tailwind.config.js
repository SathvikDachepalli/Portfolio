export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        starbucks: "#006241",
        accent: "#00754A",
        house: "#1E3932",
        uplift: "#2b5148",
        mint: "#d4e9e2",
        gold: "#cba258",
        "gold-light": "#dfc49d",
        "gold-lightest": "#faf6ee",
        cream: "#f2f0eb",
        ceramic: "#edebe9",
      },
      fontFamily: {
        sans: ["Geist", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
        serif: ["Fraunces", "Iowan Old Style", "Georgia", "serif"],
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        soft: "0 0 6px rgba(0,0,0,0.14), 0 8px 12px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
