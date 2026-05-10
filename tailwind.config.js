/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0B1120",
        primary: "#3B82F6",
        accent: "#8B5CF6",
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
        ink: "#E5E7EB",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 18px 80px rgba(59, 130, 246, 0.22)",
        violet: "0 18px 80px rgba(139, 92, 246, 0.18)",
      },
      backgroundImage: {
        "mesh": "radial-gradient(circle at 15% 10%, rgba(59,130,246,.28), transparent 28%), radial-gradient(circle at 85% 5%, rgba(139,92,246,.22), transparent 30%), radial-gradient(circle at 55% 95%, rgba(34,197,94,.13), transparent 30%)",
      },
      opacity: {
        6: "0.06",
        8: "0.08",
        12: "0.12",
        14: "0.14",
        18: "0.18",
        22: "0.22",
        25: "0.25",
        28: "0.28",
      },
    },
  },
  plugins: [],
};
