import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { CLINIC, EXAMS, FAQ } from "./data/site";

/* Só no build: scripts/prerender.mjs injeta este HTML e o JSON-LD em dist/index.html. */

export function render() {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}

const SITE = import.meta.env.VITE_SITE_URL || "/";

export function structuredData() {
  const clinic = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "DiagnosticLab"],
    "@id": `${SITE}#clinica`,
    name: CLINIC.name,
    description:
      "Clínica de radiologia em Cotia/SP: raio-X digital com laudo médico, raio-X para saúde ocupacional, densitometria óssea e corporal, mamografia digital e escanometria. Atendimento adulto e infantil, com hora marcada.",
    url: SITE,
    image: `${SITE}images/tecnica-radiografia-1200.webp`,
    logo: `${SITE}logo-cavalcante.svg`,
    telephone: "+55-11-4614-5732",
    email: CLINIC.email,
    medicalSpecialty: "Radiography",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${CLINIC.address.street}, ${CLINIC.address.district}`,
      addressLocality: "Cotia",
      addressRegion: "SP",
      postalCode: CLINIC.address.cep,
      addressCountry: "BR",
    },
    hasMap: CLINIC.mapsUrl,
    openingHoursSpecification: CLINIC.openingHours.map((h) => ({ "@type": "OpeningHoursSpecification", ...h })),
    areaServed: { "@type": "City", name: "Cotia" },
    availableService: EXAMS.map((e) => ({ "@type": "MedicalTest", name: e.name })),
    contactPoint: [{ "@type": "ContactPoint", telephone: "+55-11-4614-5732", contactType: "reservations", availableLanguage: "Portuguese" }],
    ...(CLINIC.instagramHandle ? { sameAs: [`https://www.instagram.com/${CLINIC.instagramHandle}/`] } : {}),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const website = { "@context": "https://schema.org", "@type": "WebSite", name: CLINIC.name, url: SITE, inLanguage: "pt-BR", publisher: { "@id": `${SITE}#clinica` } };

  return [clinic, faq, website];
}
