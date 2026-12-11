/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: "#04070a",
          surface: "#0a0f0a",
          card: "#0c1310",
          green: "#00ff41",
          cyan: "#00e5ff",
          magenta: "#ff2bd6",
        },
      },
      fontFamily: {
        mono: [
          "'JetBrains Mono'",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
        sans: [
          "'Inter'",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      boxShadow: {
        neon: "0 0 24px rgba(0, 255, 65, 0.25)",
        "neon-strong": "0 0 36px rgba(0, 255, 65, 0.45)",
        cyan: "0 0 24px rgba(0, 229, 255, 0.22)",
        magenta: "0 0 24px rgba(255, 43, 214, 0.22)",
      },
    },
  },
  plugins: [],
};
