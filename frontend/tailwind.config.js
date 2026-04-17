/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C63FF",
        secondary: "#FF6584",
        accent: "#4CAF50",
        background: "#F9FAFB",
        card: "#FFFFFF",
        text: "#1F2937",
        "kid-blue": "#E0F2FE",
        "kid-pink": "#FCE7F3",
        "kid-yellow": "#FEF3C7",
        "kid-green": "#DCFCE7",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        comic: ["'Comic Neue'", "cursive"],
      },
      borderRadius: {
        "xl-plus": "1.5rem",
        "2xl-plus": "2rem",
      },
    },
  },
  plugins: [],
}
