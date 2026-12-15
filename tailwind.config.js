// Colors resolve to CSS variables (see src/index.css) so both themes share one set of utilities.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        elev: token("elev"),
        "elev-2": token("elev-2"),
        line: token("line"),
        ink: token("ink"),
        soft: token("soft"),
        accent: token("accent"),
        "accent-fill": token("accent-fill"),
        "on-accent": token("on-accent"),
      },
      fontFamily: {
        sans: ["Geist Variable", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
        mono: ["Geist Mono Variable", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        display: ["Fraunces Variable", "Georgia", "serif"],
      },
      // Radius rule: containers (cards, frames) use `rounded-2xl` (16px); anything
      // interactive (buttons, chips, toggles) is a full pill.
      boxShadow: {
        frame: "0 28px 48px -32px rgb(0 0 0 / var(--shadow-a))",
        lift: "0 40px 80px -40px rgb(0 0 0 / var(--shadow-a)), 0 0 0 1px rgb(var(--line) / 0.08)",
      },
      animation: {
        twinkle: "twinkle 4s ease-in-out infinite",
        halo: "halo 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite",
      },
    },
  },
  plugins: [],
};
