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
          slate: "#355663",
          gold: "#e6ce7e",
          bone: "#f5f0e8",
        },
      },
      fontFamily: {
        // Montserrat-only typography (all display/body/meta collapse to one family).
        montserrat: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        sans: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        display: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        body: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        meta: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        // Scoped exception: monospace is permitted ONLY for pre-formatted /
        // code / terminal / ASCII content where fixed-width alignment matters.
        // Brand text (headings, body, nav, wordmarks) stays Montserrat.
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      spacing: {
        "top-frame": "108px",
        "bottom-frame": "120px",
        "left-frame": "240px",
        "right-frame": "72px",
      },
    },
  },
  plugins: [],
}