import { CLINIC, NAV_LINKS, assetUrl } from "../data/site";
import { EmailLink, InstagramLink, MapsLink, PhoneLink, PrimaryCta, WhatsAppLink } from "../components/cta";
import { Logo } from "../components/brand";
import { CONTAINER } from "../components/ui";

/* Rodapé no azul mais fundo (#0C133B): branco 17:1, navy-200 10:1. */
export function Footer() {
  const item = "inline-flex min-h-[40px] items-center text-white/90 hover:text-white hover:underline hover:underline-offset-4";
  return (
    <footer className="on-dark overflow-hidden bg-navy-700 pb-28 pt-16 sm:pt-24 text-[0.95rem] text-white md:pb-10">
      <div data-footer-inner className={CONTAINER}>
        {/* Fechamento: o telefone em tamanho de cartaz. Toque para ligar; o mesmo número atende no WhatsApp. */}
        <div className="border-b border-white/20 pb-12 sm:pb-16">
          <p data-reveal className="text-[1.05rem] text-navy-100 lg:text-[1.2rem]">
            Agende seu exame. Ligue ou chame no WhatsApp:
          </p>
          <PhoneLink
            location="rodape_destaque"
            aria-label={`Ligar para ${CLINIC.phoneDisplay}`}
            className="giant-phone nums relative mt-3 inline-block whitespace-nowrap text-[clamp(2.7rem,11vw,9rem)] font-medium leading-[0.95] tracking-[-0.04em] text-white"
          >
            <span data-reveal="chars" className="block overflow-hidden pb-[0.08em]">
              {CLINIC.phoneDisplay}
            </span>
            <span aria-hidden className="u" />
          </PhoneLink>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <PrimaryCta location="rodape_destaque" tone="white">
              Agendar pelo WhatsApp
            </PrimaryCta>
            <MapsLink location="rodape_destaque" className="text-link inline-flex min-h-[44px] items-center gap-2 text-white/90 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white">
              {CLINIC.address.street}, Centro de Cotia
            </MapsLink>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="dark" className="h-auto w-[190px]" />
            <p className="mt-6 max-w-[24rem] text-navy-100">
              Raio-X digital, densitometria óssea e corporal e mamografia digital em {CLINIC.city}. Atendimento adulto e infantil, com hora marcada.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Rodapé">
            <p className="label text-navy-200">Neste site</p>
            <ul className="mt-2 grid">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={item}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label text-navy-200">Contato</p>
            <ul className="nums mt-2 grid">
              <li>
                <WhatsAppLink location="rodape" className={item}>
                  WhatsApp {CLINIC.phoneDisplay}
                </WhatsAppLink>
              </li>
              <li>
                <PhoneLink location="rodape" className={item}>
                  Telefone {CLINIC.phoneDisplay}
                </PhoneLink>
              </li>
              <li>
                <EmailLink location="rodape" className={`${item} break-all`}>
                  {CLINIC.email}
                </EmailLink>
              </li>
              {CLINIC.instagramHandle && (
                <li>
                  <InstagramLink location="rodape" className={item}>
                    @{CLINIC.instagramHandle}
                  </InstagramLink>
                </li>
              )}
              <li>
                <MapsLink location="rodape" className="inline-block py-2 leading-relaxed text-white/90 hover:text-white hover:underline hover:underline-offset-4">
                  {CLINIC.address.street}
                  <br />
                  {CLINIC.address.district}, {CLINIC.address.city}, CEP {CLINIC.address.cep}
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

        <div className="mt-12 grid gap-2 border-t border-white/20 pt-6 text-[0.84rem] leading-relaxed text-navy-100">
          {CLINIC.technicalDirector && <p>Responsável técnico: {CLINIC.technicalDirector}</p>}
          <p className="max-w-[60rem]">
            As informações deste site têm caráter informativo e não substituem a avaliação de um médico. A indicação de cada exame é do profissional que acompanha você. Em emergências, procure o pronto
            atendimento mais próximo ou ligue 192 (SAMU).
          </p>
          <p className="flex flex-wrap items-center gap-x-6">
            <span>
              © {new Date().getFullYear()} {CLINIC.name}
            </span>
            <a href={assetUrl("politica-de-privacidade.html")} className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-white">
              Política de privacidade
            </a>
            <button type="button" onClick={() => window.dispatchEvent(new Event("cavalcante:cookies"))} className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-white">
              Preferências de cookies
            </button>
            <a href="#topo" className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-white">
              Voltar ao topo
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
