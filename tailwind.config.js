/**
 * Tailwind CSS Configuration for Aura & Co.
 * Features:
 * - Premium neutral palette (stone-50, stone-900)
 * - Serif headers with sans-serif body text
 * - Custom tracking for elegant spacing
 */

export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./index.html"],
  theme: {
    extend: {
      colors: {
        primary: "#f8fafc",
        secondary: "#ffffff",
        accent: "#1e293b",
        stone: {
          50: "#f9fafb",
          900: "#0f172a"
        }
      },
      fontFamily: {
        serif: ["Georgia", "serif"],
        sans: ["Inter", "sans-serif"]
      },
      spacing: {
        '12': '3rem',
        '24': '6rem'
      }
    }
  },
  plugins: [],
  corePlugins: {
    preflight: false
  }
};