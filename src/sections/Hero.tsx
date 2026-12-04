import { Check } from "@phosphor-icons/react";
import { CLINIC, WEEK } from "../data/site";
import { useClinicNow } from "../lib/today";
import { MapsLink, PhoneCta, PhoneLink, PrimaryCta } from "../components/cta";
import { StatusLine } from "../components/chrome";
import { CONTAINER, Picture } from "../components/ui";

const FACTS = ["Raio-X com laudo médico", "Adulto e infantil", `Convênio ${CLINIC.insurance}`];

/*
 * Entrada (src/lib/motion.ts, hero()): o título sobe linha a linha, a foto abre com a varredura de luz,
 * depois o texto, os botões e a ficha de baixo, em cascata.
 */
export function Hero() {
  return (
    <section id="topo" className="bg-white">
      <div className={`${CONTAINER} grid gap-y-9 pb-10 pt-9 sm:pt-14 lg:min-h-[calc(100svh-10rem)] lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:pb-16 lg:pt-12`}>
        <div className="lg:col-span-7">
          {/* Uma linha por exame, cada um na sua cor, e "Em Cotia" em azul (pedido da clínica, 04/12). */}
          <h1 data-hero="title" className="h1 hero-title text-navy-500">
            <span className="block text-navy-500">Raio-X</span>
            <span className="block text-red-500">Densitometria óssea e corporal</span>
            <span className="block text-pink-500">Mamografia digital</span>
            <span className="block text-navy-500">Em Cotia</span>
          </h1>
          <p data-hero="item" className="mt-6 max-w-[34rem] text-pretty text-[1.08rem] text-ink-muted lg:mt-8 lg:text-[1.15rem]">
            Raio-X digital com laudo médico, densitometria óssea e corporal e mamografia digital. Exames com hora marcada, no Centro de Cotia.
          </p>
          <div data-hero="item" className="mt-8 flex flex-wrap items-center gap-3">
            <PrimaryCta location="hero">Agendar pelo WhatsApp</PrimaryCta>
            <PhoneCta location="hero" />
          </div>
          <ul data-hero="item" className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-ink">
            {FACTS.map((f) => (
              <li key={f} className="inline-flex items-center gap-2">
                <Check weight="bold" className="h-4 w-4 text-navy-400" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <figure className="lg:col-span-5">
          <Picture
            name="tecnica-radiografia"
            eager
            scan="load"
            parallax={4}
            sizes="(min-width: 1024px) 470px, 92vw"
            alt="Profissional da Cavalcante Radiologia conferindo uma radiografia de tórax contra a luz"
            position="60% 28%"
            className="aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-[4/5]"
          />
        </figure>
      </div>

      <InfoBand />
    </section>
  );
}

/*
 * O que quem chega precisa saber antes de qualquer texto: horário de hoje, endereço, telefone e convênio.
 * Quatro campos com rótulo, na mesma régua de uma ficha.
 */
function InfoBand() {
  const now = useClinicNow();
  const today = now ? WEEK[now.day] : null;
  const cell = "col-span-2 border-t border-rule py-5 lg:col-span-1 lg:border-l lg:border-t-0 lg:px-7 lg:py-6 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0";
  const value = "mt-1.5 block text-[1.02rem] font-medium leading-snug text-navy-500";
  const sub = "mt-1 inline-block text-[0.88rem] text-ink-muted underline decoration-navy-500/30 underline-offset-4 transition-colors hover:text-navy-500 hover:decoration-navy-500";
  return (
    <div className="border-y border-rule bg-paper">
      <dl className={`${CONTAINER} grid grid-cols-2 gap-x-6 lg:grid-cols-[1.25fr_1.1fr_0.95fr_0.9fr] lg:gap-x-0`}>
        <div data-hero="cell" className={`${cell} border-t-0`}>
          <dt className="label text-ink-muted">{today ? `Horário de hoje, ${today.label}` : "Horário de atendimento"}</dt>
          <dd>
            <span className={`${value} nums`}>
              {today ? (today.slots.length ? today.slots.join(" e ") : "Sem atendimento") : "Seg. a sex.: 08h às 12h e 14h às 16h"}
            </span>
            {today ? <StatusLine className="mt-1 text-[0.88rem] text-ink-muted" /> : <span className="nums mt-1 block text-[0.88rem] text-ink-muted">Sábado: 08h às 11h</span>}
          </dd>
        </div>
        <div data-hero="cell" className={cell}>
          <dt className="label text-ink-muted">Endereço</dt>
          <dd>
            <span className={value}>{CLINIC.address.street}</span>
            <MapsLink location="hero" className={sub}>
              Centro de Cotia. Ver no mapa
            </MapsLink>
          </dd>
        </div>
        <div data-hero="cell" className={`${cell} !col-span-1`}>
          <dt className="label text-ink-muted">Telefone e WhatsApp</dt>
          <dd>
            <PhoneLink location="faixa_info" className={`${value} nums hover:underline hover:underline-offset-4`}>
              {CLINIC.phoneDisplay}
            </PhoneLink>
            <span className="mt-1 block text-[0.88rem] text-ink-muted">O número é o mesmo</span>
          </dd>
        </div>
        <div data-hero="cell" className={`${cell} !col-span-1`}>
          <dt className="label text-ink-muted">Convênio</dt>
          <dd>
            <span className={value}>{CLINIC.insurance}</span>
            <a href="#convenio" className={sub}>
              Exames cobertos
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
