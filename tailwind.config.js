/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        // Upgraded readable scale so no text feels tiny on laptop/projector screens
        xs: ["0.8125rem", { lineHeight: "1.45" }], // 13px
        sm: ["0.9375rem", { lineHeight: "1.55" }], // 15px
        base: ["1rem", { lineHeight: "1.6" }],     // 16px
        lg: ["1.125rem", { lineHeight: "1.5" }],   // 18px
        xl: ["1.3125rem", { lineHeight: "1.4" }],  // 21px
      },
      colors: {
        // Warm Cream & Cobalt Brand Ramp (inspired by bold playful editorial brand)
        paper: {
          DEFAULT: "#FFFBF2",
          sidebar: "#F6F1E4",
          card: "#FFFFFF",
          raised: "#F3EDE0",
          hover: "#EAE2D0",
        },
        // Soft sky-blue tint for calm highlight surfaces
        calm: {
          surface: "#EEF3FF",
          border: "rgba(13, 71, 201, 0.16)",
        },
        // Deep navy-slate ink (crisp readability on warm cream)
        ink: {
          DEFAULT: "#14213D",
          secondary: "#3D4B66",
          muted: "#5B6780",
        },
        line: {
          DEFAULT: "rgba(20, 33, 61, 0.10)",
          strong: "rgba(20, 33, 61, 0.18)",
        },
        // Bold Cobalt Blue primary accent
        accent: {
          DEFAULT: "#0D47C9",
          hover: "#09369E",
          soft: "rgba(13, 71, 201, 0.10)",
        },
        // Cheerful Marigold Yellow secondary pop accent
        sun: {
          DEFAULT: "#FDBB2D",
          hover: "#E8A61B",
          soft: "#FFF3CF",
        },
        // Semantic Colors
        semantic: {
          positive: "#1D8A5A",
          "positive-soft": "rgba(29, 138, 90, 0.12)",
          warning: "#C47F17",
          "warning-soft": "rgba(196, 127, 23, 0.12)",
          danger: "#C93B3B",
          "danger-soft": "rgba(201, 59, 59, 0.10)",
          info: "#0D47C9",
          "info-soft": "rgba(13, 71, 201, 0.10)",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        display: ['"Fredoka"', '"Plus Jakarta Sans"', "sans-serif"],
        serif: ['"Fredoka"', '"Plus Jakarta Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        subtle: "0 2px 6px rgba(20, 33, 61, 0.05)",
        float: "0 12px 30px rgba(13, 71, 201, 0.10)",
      },
      transitionTimingFunction: {
        unslop: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
