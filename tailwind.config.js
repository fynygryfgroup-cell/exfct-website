/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#090909",
        institutional: "#355663",
        gold: "#e6ce7e",
        // Prague Architecture Design System
        prague: {
          obsidian: "#0f1f2a",
          "obsidian-light": "#142838",
          slate: "#355663",
          gold: "#e6ce7e",
          bone: "#f5f0e8",
        },
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        // Prague Architecture Typography
        display: ["'Times New Roman'", "Times", "serif"],
        body: ["Montserrat", "sans-serif"],
        meta: ["'Courier New'", "Courier", "monospace"],
      },
      spacing: {
        "top-frame": "96px",
        "bottom-frame": "120px",
        "left-frame": "240px",
        "right-frame": "48px",
      },
    },
  },
  plugins: [],
}