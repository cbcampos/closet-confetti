export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#FF6B6B",
        "secondary": "#20B2AA",
        "gold": "#D4AF37",
        "lavender": "#E6E6FA",
        "background-light": "#FFFFFF",
        "primary-text": "#333333",
        "secondary-text": "#666666",
      },
      fontFamily: {
        "display": ["Playfair Display", "serif"],
        "sans": ["Lato", "sans-serif"]
      },
    },
  },
  plugins: [],
}
