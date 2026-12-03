/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        // Readable scale across laptop & classroom projector
        xs: ["0.8125rem", { lineHeight: "1.45" }], // 13px
        sm: ["0.9375rem", { lineHeight: "1.55" }], // 15px
        base: ["1rem", { lineHeight: "1.6" }],     // 16px
        lg: ["1.125rem", { lineHeight: "1.5" }],   // 18px
        xl: ["1.3125rem", { lineHeight: "1.4" }],  // 21px
      },
      colors: {
        // One cohesive warm-paper neutral ramp (quiet chrome)
        paper: {
          DEFAULT: "#FAF9F6",
          sidebar: "#F4F2EC",
          card: "#FFFFFF",
          raised: "#EFECE4",
          hover: "#E6E2D8",
        },
        // Soft tinted surface for subtle callouts
        calm: {
          surface: "#F2F5FA",
          border: "rgba(59, 82, 132, 0.14)",
        },
        // Three disciplined text roles
        ink: {
          DEFAULT: "#1E293B",
          secondary: "#475569",
          muted: "#64748B",
        },
        // Quiet hairline borders (8% / 14%)
        line: {
          DEFAULT: "rgba(30, 41, 59, 0.08)",
          strong: "rgba(30, 41, 59, 0.14)",
        },
        // Single primary UI accent (Muted Indigo)
        accent: {
          DEFAULT: "#3B5284",
          hover: "#2E416A",
          soft: "rgba(59, 82, 132, 0.08)",
        },
        // Warm Mimi signature (reserved for Mimi mascot & rare warm highlights)
        mimi: {
          DEFAULT: "#C9631A",
          hover: "#B05413",
          fur: "#F2994A",
        },
        // Kept softly toned for backward compatibility in any existing classes
        sun: {
          DEFAULT: "#E9B949",
          hover: "#D8A636",
          soft: "#FAF4E4",
        },
        peach: {
          DEFAULT: "#FAF4EC",
          border: "rgba(201, 99, 26, 0.14)",
        },
        // Toned Semantic Colors (carry meaning only)
        semantic: {
          positive: "#2A7D5F",
          "positive-soft": "rgba(42, 125, 95, 0.10)",
          warning: "#B07219",
          "warning-soft": "rgba(176, 114, 25, 0.10)",
          danger: "#B84242",
          "danger-soft": "rgba(184, 66, 66, 0.09)",
          info: "#3B5284",
          "info-soft": "rgba(59, 82, 132, 0.09)",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        display: ['"Fredoka"', '"Plus Jakarta Sans"', "sans-serif"],
        serif: ['"Fredoka"', '"Plus Jakarta Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(30, 41, 59, 0.04)",
        float: "0 8px 24px rgba(30, 41, 59, 0.07)",
      },
      transitionTimingFunction: {
        unslop: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
