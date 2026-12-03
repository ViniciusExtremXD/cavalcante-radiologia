import React from "react";
import ReactDOM from "react-dom/client";
// Títulos: Bodoni Moda com os eixos de peso e tamanho óptico (romano e itálico).
import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource-variable/bodoni-moda/opsz-italic.css";
// Texto: Open Sauce One, a fonte do folder impresso da clínica.
import "@fontsource/open-sauce-one/latin-400.css";
import "@fontsource/open-sauce-one/latin-500.css";
import "@fontsource/open-sauce-one/latin-600.css";
import "./styles.css";
import App from "./App";
import { captureAttribution } from "./lib/attribution";

captureAttribution();

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// O HTML de produção vem pré-renderizado (scripts/prerender.mjs); em dev o root começa vazio.
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
