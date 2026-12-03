/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /*
         * Cores do material da clínica: azul do logo #172161 e vermelho do trifólio #DC1832.
         * O vermelho fica restrito ao logo e a um marcador pequeno ("hoje"); o site é azul, branco e cinza frio.
         * Contraste (WCAG): ink 15:1 e muted 6,5:1 sobre branco; branco 15:1 sobre navy-500/600/700;
         * navy-200 9:1 ou mais sobre navy-600/700.
         */
        paper: { DEFAULT: "#F3F5F8", 200: "#E8ECF2" },
        rule: "#D7DCE6",
        navy: {
          50: "#EEF1FA",
          100: "#DDE3F4",
          200: "#B9C4E6",
          300: "#8796CC",
          400: "#4A5BA6",
          500: "#172161",
          600: "#111A4E",
          700: "#0C133B",
        },
        red: { 500: "#DC1832" },
        /* Rosa do flyer da mamografia/convênio: #D91267 só em texto grande (4,3:1); #B80F57 em texto normal (5,9:1). */
        pink: { 50: "#FEF3F8", 100: "#FEEAF3", 200: "#FDD1E7", 500: "#D91267", 600: "#B80F57" },
        ink: { DEFAULT: "#1A1F33", muted: "#565D73" },
      },
      fontFamily: {
        /* Fira Sans: humanista, feita para leitura, com algarismos claros (telefone e horários). */
        sans: ['"Fira Sans"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "system-ui", "sans-serif"],
        /* Versão condensada só para rótulos pequenos e cabeçalhos de tabela. */
        label: ['"Fira Sans Condensed"', '"Fira Sans"', "system-ui", "sans-serif"],
      },
      maxWidth: { page: "76rem" },
    },
  },
  plugins: [],
};
