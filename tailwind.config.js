/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // On définit déjà une palette chaleureuse pour le restaurant
        primary: "#d35400", // Un orange brûlé/terracotta
        secondary: "#2c3e50", // Un bleu nuit sombre élégant
        accent: "#f39c12", // Une touche dorée
        background: "#fdfbf7", // Un blanc cassé/crème (plus doux que le blanc pur)
      },
      fontFamily: {
        // On pourra importer des google fonts plus tard
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'], // Pour les titres de plats
      }
    },
  },
  plugins: [],
}