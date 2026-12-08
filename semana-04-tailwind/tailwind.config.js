/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/js/**/*.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primaria: {
          50: "#EEF7F6",
          100: "#D9EDEB",
          200: "#B2DCD7",
          300: "#88C8C0",
          400: "#59B3A8",
          500: "#2A9D8F",
          600: "#218276",
          700: "#1B645C",
          800: "#144B45",
          900: "#0E3531",
          DEFAULT: "#2A9D8F",
        },
       fundo: {
          DEFAULT: "#F8F9FA",
          escuro: "#121212", 
        },
        superficie: {
          DEFAULT: "#FFFFFF", 
          escuro: "#1E1E1E", 
        },
        texto: {
          DEFAULT: "#2C3E50", 
          escuro: "#E0E0E0",
        },
        "texto-suave": {
          DEFAULT: "#5D6D7E", 
          escuro: "#A0A0A0",
        },
        borda: {
          DEFAULT: "#E9ECEF", 
          escuro: "#333333",
        },
        "borda-forte": {
          DEFAULT: "#7B8794", 
          escuro: "#757575",
        },
        midia: {
          DEFAULT: "#E9ECEF", 
          escuro: "#2A2A2A",
        },
        
        sucesso: {
          claro: "#D8F3DC",
          DEFAULT: "#40916C",
          forte: "#1B4332",
        },
        alerta: {
          claro: "#FBF0D3",
          DEFAULT: "#E9C46A",
          forte: "#7A5C12",
        },
        erro: {
          claro: "#FBE2DB",
          DEFAULT: "#E76F51",
          forte: "#9C3218",
        },
        info: {
          claro: "#DCE8EE",
          DEFAULT: "#264653",
          forte: "#264653",
        },
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "Tahoma", "Geneva", "Verdana", "sans-serif"],
        display: ['"Space Grotesk"', "Inter", "Segoe UI", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Consolas", "monospace"],
      },
      fontSize: {
        secao: ["2rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }], 
        display: ["2.75rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      spacing: {
        gutter: "5%", 
        grade: "1.5rem", 
        cartao: "2rem", 
        "secao-sm": "3rem", 
        secao: "4rem", 
      },
      maxWidth: {
        conteudo: "1200px", 
        leitura: "1000px", 
      },
      borderRadius: {
        botao: "6px",
        midia: "8px",
        cartao: "12px",
      },
      boxShadow: {
        header: "0 2px 10px rgba(0, 0, 0, 0.05)",
        cartao: "0 4px 15px rgba(0, 0, 0, 0.05)",
        "cartao-hover": "0 8px 15px rgba(0, 0, 0, 0.1)",
      },
      transitionDuration: {
        400: "400ms", 
      },
    },
  },
  plugins: [],
};


