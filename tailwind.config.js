/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        institutional: "#355663",
        gold: "#e6ce7e",
        // Bronze text hierarchy (RFT-143)
        bronze: "#c4a35a",
        "bronze-deep": "#a0906a",
        // Prague Architecture Design System
        prague: {
          obsidian: "#0f1f2a",
          slate: "#355663",
          gold: "#e6ce7e",
          bone: "#f5f0e8",
          bronze: "#c4a35a",
          "bronze-deep": "#a0906a",
        },
      },
      fontFamily: {
        // Montserrat-only typography (all display/body/meta collapse to one family).
        montserrat: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        sans: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        display: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        body: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        meta: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        mono: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
      },
      spacing: {
        "top-frame": "96px",
        "bottom-frame": "120px",
        "left-frame": "240px",
        "right-frame": "72px",
      },
    },
  },
  plugins: [],
}