// Colours are CSS variables (see src/index.css), so a section with the
// class "on-plum" flips every token inside it to its light-on-dark value.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        page: token("page"),
        surface: token("surface"),
        ink: token("ink"),
        soft: token("soft"),
        mute: token("mute"),
        line: token("line"),
        accent: token("accent"),
        tint: token("tint"),
        ok: token("ok"),
        bad: token("bad"),
        plum: "#2b1436",
        call: { DEFAULT: "#0b7f47", deep: "#08663a" },
      },
      fontFamily: {
        sans: ['"Mona Sans Variable"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      borderRadius: { lg: "6px", xl: "8px", "2xl": "10px", "3xl": "14px" },
    },
  },
  plugins: [],
};
