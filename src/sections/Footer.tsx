import { motion } from "framer-motion";
import { ArrowUp } from "@phosphor-icons/react";
import { CLINIC, NAV_LINKS, assetUrl } from "../data/site";
import { EASE_SOFT } from "../components/motion";
import { EmailLink, InstagramLink, MapsLink, PhoneLink, WhatsAppLink } from "../components/cta";
import { Logo } from "../components/brand";

/* Rodapé no azul mais fundo (#0C133B): branco 17:1, navy-200 10:1. */
export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-navy-700 pb-28 pt-20 text-white md:pb-12">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="dark" className="h-auto w-[230px]" />
            <p className="mt-7 max-w-[26rem] text-[16px] leading-relaxed text-navy-100">
              Raio-X digital, densitometria óssea e corporal e mamografia digital em {CLINIC.city}. Atendimento adulto e infantil, com hora marcada.
            </p>
            <p className="mt-4 text-[15px] text-navy-200">Convênio {CLINIC.insurance}</p>
          </div>

          <nav className="md:col-span-3" aria-label="Rodapé">
            <p className="caps text-navy-200">Navegue</p>
            <ul className="mt-4 grid">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-[44px] items-center text-[16px] text-white/90 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="caps text-navy-200">Contato</p>
            <ul className="mt-4 grid text-[16px] text-white/90">
              <li>
                <WhatsAppLink location="rodape" className="inline-flex min-h-[44px] items-center hover:text-white">
                  WhatsApp {CLINIC.phoneDisplay}
                </WhatsAppLink>
              </li>
              <li>
                <PhoneLink location="rodape" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Telefone {CLINIC.phoneDisplay}
                </PhoneLink>
              </li>
              <li>
                <EmailLink location="rodape" className="inline-flex min-h-[44px] items-center break-all hover:text-white">
                  {CLINIC.email}
                </EmailLink>
              </li>
              {CLINIC.instagramHandle && (
                <li>
                  <InstagramLink location="rodape" className="inline-flex min-h-[44px] items-center hover:text-white">
                    @{CLINIC.instagramHandle}
                  </InstagramLink>
                </li>
              )}
              <li>
                <MapsLink location="rodape" className="inline-block min-h-[44px] py-2 leading-relaxed hover:text-white">
                  {CLINIC.address.street}
                  <br />
                  {CLINIC.address.district}, {CLINIC.address.city}, {CLINIC.address.cep}
                </MapsLink>
              </li>
              <li className="py-2 leading-relaxed text-navy-200">
                Segunda a sexta: 08h às 12h e 14h às 16h
                <br />
                Sábado: 08h às 11h
              </li>
            </ul>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE_SOFT }}
          className="font-display mt-16 select-none whitespace-nowrap text-[clamp(3rem,17.6vw,16.4rem)] leading-none tracking-tightest text-white/[0.07]"
          aria-hidden
        >
          Cavalcante
        </motion.p>

        <div className="mt-6 grid gap-4 border-t border-white/15 pt-8 text-[13.5px] leading-relaxed text-white/90 md:grid-cols-[1fr_auto] md:items-start">
          <div className="grid gap-1.5">
            {CLINIC.technicalDirector && <p>Responsável técnico: {CLINIC.technicalDirector}</p>}
            <p>
              As informações deste site têm caráter informativo e não substituem a avaliação de um médico. A indicação de cada exame é do profissional que acompanha você. Em emergências, procure o pronto
              atendimento mais próximo ou ligue 192 (SAMU).
            </p>
            <p className="flex flex-wrap items-center gap-x-4">
              <span>
                © {new Date().getFullYear()} {CLINIC.name}
              </span>
              <a href={assetUrl("politica-de-privacidade.html")} className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-white">
                Política de privacidade
              </a>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("cavalcante:cookies"))}
                className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-white"
              >
                Preferências de cookies
              </button>
            </p>
          </div>
          <a
            href="#topo"
            className="group inline-flex min-h-[44px] items-center gap-2 justify-self-start rounded-full border border-white/25 px-5 text-white/90 transition-colors hover:border-white/60 hover:text-white md:justify-self-end"
          >
            Voltar ao topo <ArrowUp weight="bold" className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
