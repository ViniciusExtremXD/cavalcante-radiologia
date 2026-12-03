/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /*
         * Cores tiradas do material da clínica (flyers e folder de 2025/2026):
         *  - azul do logo #172161 · vermelho do trifólio #DC1832 · rosa da mamografia #FDD1E7 / #D91267.
         * Fundo: branco frio de negatoscópio (#F5F7FB), não creme.
         * Contraste medido (WCAG):
         *  - fundo claro: texto ink 16:1, ink-soft 7,5:1, navy-500 14:1, red-500 4,6:1 (texto normal ok), red-600 6,5:1.
         *  - navy-500/600/700: branco 15:1 ou mais; navy-200 9:1 ou mais; red-400 só em texto GRANDE (4,4:1).
         *  - pink-100/200: texto navy-500 11:1 ou mais; pink-500 só em texto grande (4,3:1).
         */
        paper: {
          DEFAULT: "#F5F7FB",
          50: "#FFFFFF",
          100: "#F5F7FB",
          200: "#E9EEF6",
          300: "#D8E0EE",
        },
        navy: {
          50: "#EEF1FA",
          100: "#DDE3F4",
          200: "#B9C4E6",
          300: "#8796CC",
          400: "#4A5BA6",
          500: "#172161",
          600: "#111A4E",
          700: "#0C133B",
          800: "#080D2B",
        },
        red: {
          400: "#F0566B",
          500: "#DC1832",
          600: "#B8112A",
        },
        pink: {
          100: "#FEEAF3",
          200: "#FDD1E7",
          500: "#D91267",
        },
        /* Tinta azulada: nada de preto puro. */
        ink: {
          DEFAULT: "#151A30",
          soft: "#48506E",
          deep: "#0B0F22",
        },
      },
      fontFamily: {
        /* Bodoni (didone, alto contraste) conversa com o "Cavalcante" do logo. */
        display: ['"Bodoni Moda Variable"', "Georgia", "serif"],
        /* Open Sauce One é a fonte do folder impresso da clínica. */
        sans: ['"Open Sauce One"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.03em",
        caps: "0.16em",
      },
      /* Sombras longas e claras, tingidas de azul (nunca preto). */
      boxShadow: {
        soft: "0 1px 2px rgba(23,33,97,0.05), 0 10px 26px -14px rgba(23,33,97,0.16)",
        card: "0 1px 2px rgba(23,33,97,0.05), 0 16px 36px -18px rgba(23,33,97,0.2), 0 40px 70px -44px rgba(23,33,97,0.24)",
        lift: "0 2px 4px rgba(23,33,97,0.06), 0 22px 46px -22px rgba(23,33,97,0.28), 0 56px 90px -50px rgba(23,33,97,0.34)",
        navy: "0 14px 30px -16px rgba(12,19,59,0.65)",
        /* Luz do negatoscópio: halo claro em volta dos filmes nas seções escuras */
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 30px 80px -30px rgba(135,150,204,0.45)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.35" },
          "100%": { transform: "scale(1.7)", opacity: "0" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2.8s cubic-bezier(0.2, 0.6, 0.3, 1) infinite",
        "spin-slow": "spin-slow 26s linear infinite",
      },
    },
  },
  plugins: [],
};
