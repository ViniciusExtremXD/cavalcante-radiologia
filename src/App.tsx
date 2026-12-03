import { useEffect } from "react";
import { pushEvent } from "./data/site";
import { initMotion } from "./lib/motion";
import { CookieNotice, Header, MobileBar } from "./components/chrome";
import { Hero } from "./sections/Hero";
import { Exams } from "./sections/Exams";
import { Densitometry } from "./sections/Densitometry";
import { Mammography } from "./sections/Mammography";
import { Panoramics } from "./sections/Panoramics";
import { Coverage } from "./sections/Coverage";
import { Clinic } from "./sections/Clinic";
import { Steps } from "./sections/Steps";
import { Faq } from "./sections/Faq";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function App() {
  useEffect(() => initMotion(), []);

  useEffect(() => {
    // Quais partes da página o visitante chega a ver (uma vez por seção). Só o id da seção, nada de saúde.
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (!entry.isIntersecting || seen.has(id)) continue;
          seen.add(id);
          pushEvent("section_view", { section_id: id });
        }
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll("main section[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a href="#exames" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[90] focus:rounded-[6px] focus:bg-navy-500 focus:px-5 focus:py-3 focus:text-white">
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <Exams />
        <Densitometry />
        <Mammography />
        <Panoramics />
        <Coverage />
        <Clinic />
        <Steps />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <CookieNotice />
    </>
  );
}
