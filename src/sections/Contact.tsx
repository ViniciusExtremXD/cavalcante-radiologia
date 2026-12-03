import { ArrowUpRight, EnvelopeSimple, InstagramLogo, NavigationArrow, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { CLINIC, assetUrl } from "../data/site";
import { useToday } from "../lib/today";
import { ClipReveal, CurveTop, Kicker, Reveal, SplitWords } from "../components/motion";
import { EmailLink, InstagramLink, MapsLink, PhoneCta, PhoneLink, PrimaryCta, WhatsAppLink } from "../components/cta";

/* Endereço, horários e todos os canais, no bloco azul do logo: branco em qualquer tamanho (15:1). */
export function Contact() {
  const day = useToday();
  // Linha de "hoje" na tabela: segunda a sexta (1 a 5) ou sábado (6). Domingo não destaca nenhuma.
  const todayRow = day === null || day === 0 ? -1 : day === 6 ? 1 : 0;

  const row = "group flex min-h-[68px] items-center gap-4 border-b border-white/20 py-4 transition-colors duration-500 hover:border-white/60";
  const arrow = <ArrowUpRight weight="bold" className="ml-auto h-4 w-4 shrink-0 text-white transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />;
  const label = "caps block text-navy-200";
  // Números (telefone, endereço) na sem serifa: o "1" da Bodoni parece um "I".
  const value = "mt-1 block text-[1.2rem] font-semibold leading-snug text-white sm:text-[1.4rem]";

  return (
    <section id="contato" className="on-dark relative overflow-x-clip bg-navy-500 pb-24 pt-14 text-white sm:pb-32 sm:pt-20">
      <CurveTop fill="#172161" />
      <div className="glow pointer-events-none absolute -left-60 top-20 h-[50rem] w-[50rem] [--glow-a:0.35] [--glow:74_91_166]" />

      <div className="relative mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Kicker tone="soft">Endereço e horários</Kicker>
            <h2 className="font-display display-lg mt-6 text-[clamp(2.5rem,5.4vw,4.8rem)] leading-[1] tracking-tightest text-white">
              <SplitWords text="Vamos marcar" className="block" />
              <SplitWords text="*o seu exame?*" delay={0.12} className="block" accentClassName="italic text-navy-200" />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-pretty text-[17.5px] leading-relaxed text-navy-100 lg:text-[18.5px]">
                Os exames são feitos com hora marcada. Chame no WhatsApp ou ligue: o número é o mesmo.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-9">
              <h3 className="caps text-navy-200">Horário de atendimento</h3>
              <dl className="mt-4 border-t border-white/20">
                {CLINIC.hours.map((h, i) => (
                  <div key={h.days} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/20 py-4">
                    <dt className="flex items-center gap-2.5 text-[17px] text-white">
                      {h.days}
                      {todayRow === i && <span className="rounded-full bg-white px-2.5 py-0.5 text-[12px] font-semibold text-navy-600">hoje</span>}
                    </dt>
                    <dd className="text-[1.15rem] font-semibold text-white sm:text-[1.3rem]">{h.time}</dd>
                  </div>
                ))}
              </dl>
              {day === 0 && <p className="mt-3 text-[15px] text-navy-100">Hoje, domingo, não há atendimento. Voltamos na segunda, às 08h.</p>}
              <p className="mt-3 text-[15px] text-navy-100">É necessário agendar com antecedência.</p>
            </Reveal>

            <Reveal delay={0.2} className="mt-9 flex flex-wrap items-center gap-3">
              <PrimaryCta location="contato" tone="white">
                Agendar exame
              </PrimaryCta>
              <PhoneCta location="contato" tone="white" />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ClipReveal radius={30} className="relative overflow-hidden rounded-[1.9rem] bg-navy-700 shadow-glow">
              <div className="relative h-[320px] sm:h-[420px]">
                <iframe
                  title={`Mapa: ${CLINIC.name}, ${CLINIC.address.oneLine}`}
                  src={CLINIC.mapsEmbed}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ClipReveal>

            <div className="mt-6 flex items-center gap-4 rounded-[1.4rem] border border-white/15 bg-white/[0.06] p-3 pr-5">
              <img
                src={assetUrl("images/placa-fachada-478.webp")}
                alt="Placa da fachada: Cavalcante, Raio X Digital, adulto e infantil"
                width={478}
                height={478}
                loading="lazy"
                decoding="async"
                className="h-[76px] w-[76px] shrink-0 rounded-2xl object-cover sm:h-[92px] sm:w-[92px]"
              />
              <p className="text-[15.5px] leading-snug text-navy-100">
                <strong className="block font-semibold text-white">Procure pela placa da Cavalcante.</strong>
                Ela fica na fachada da clínica, no número 84.
              </p>
            </div>

            <ul className="mt-6 border-t border-white/20">
              <li>
                <MapsLink location="contato" className={row}>
                  <NavigationArrow weight="light" className="h-6 w-6 shrink-0 text-white" />
                  <span className="min-w-0">
                    <span className={label}>Como chegar</span>
                    <span className={value}>{CLINIC.address.street}</span>
                    <span className="block text-[15px] text-navy-100">
                      {CLINIC.address.district}, {CLINIC.address.city}, {CLINIC.address.cep}
                    </span>
                  </span>
                  {arrow}
                </MapsLink>
              </li>
              <li>
                <WhatsAppLink location="contato_lista" className={row}>
                  <WhatsappLogo weight="light" className="h-6 w-6 shrink-0 text-white" />
                  <span>
                    <span className={label}>WhatsApp para agendar</span>
                    <span className={value}>{CLINIC.phoneDisplay}</span>
                  </span>
                  {arrow}
                </WhatsAppLink>
              </li>
              <li>
                <PhoneLink location="contato_lista" className={row}>
                  <Phone weight="light" className="h-6 w-6 shrink-0 text-white" />
                  <span>
                    <span className={label}>Telefone</span>
                    <span className={value}>{CLINIC.phoneDisplay}</span>
                  </span>
                  {arrow}
                </PhoneLink>
              </li>
              <li>
                <EmailLink location="contato" className={row}>
                  <EnvelopeSimple weight="light" className="h-6 w-6 shrink-0 text-white" />
                  <span className="min-w-0">
                    <span className={label}>E-mail</span>
                    <span className={`${value} break-all`}>{CLINIC.email}</span>
                  </span>
                  {arrow}
                </EmailLink>
              </li>
              {CLINIC.instagramHandle && (
                <li>
                  <InstagramLink location="contato" className={row}>
                    <InstagramLogo weight="light" className="h-6 w-6 shrink-0 text-white" />
                    <span className="min-w-0">
                      <span className={label}>Instagram</span>
                      <span className={`${value} break-all`}>@{CLINIC.instagramHandle}</span>
                    </span>
                    {arrow}
                  </InstagramLink>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
