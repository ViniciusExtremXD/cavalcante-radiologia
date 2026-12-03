import { APPLICATIONS, DENSITOMETRY, photo } from "../data/site";
import { PhoneCta, PrimaryCta } from "../components/cta";
import { CONTAINER } from "../components/ui";

/*
 * Único bloco escuro do miolo do site. Abre com a varredura (src/lib/motion.ts, xray()): a sala de
 * densitometria aparece como uma radiografia e, presa à rolagem, a linha do scanner desce e revela a foto.
 * Depois, os dois exames lado a lado, sem abas: quem chega com um pedido médico compara os dois de uma vez.
 * Textos do folder de densitometria.
 */
const ROOM = photo("sala-densitometria");

export function Densitometry() {
  const c = DENSITOMETRY.corporal;
  const o = DENSITOMETRY.ossea;
  return (
    <section id="densitometria" data-expand className="on-dark bg-navy-600 pb-16 text-white sm:pb-20 lg:pb-28">
      <div>
        <div data-xray className="relative h-[100svh] min-h-[560px] overflow-hidden bg-navy-700">
          <img
            data-xray-base
            src={ROOM.src}
            srcSet={ROOM.srcSet}
            sizes="100vw"
            width={ROOM.width}
            height={ROOM.height}
            alt="Sala de densitometria da Cavalcante Radiologia, com o equipamento e um painel de paisagem na parede"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[50%_62%]"
          />
          {/* A mesma foto em radiografia, por cima; a varredura recorta de cima para baixo. */}
          <div data-xray-film aria-hidden className="absolute inset-0">
            <img src={ROOM.src} srcSet={ROOM.srcSet} sizes="100vw" alt="" loading="lazy" decoding="async" className="xray-img absolute inset-0 h-full w-full object-cover object-[50%_62%]" />
            <div className="absolute inset-0 bg-navy-300 mix-blend-color" />
          </div>
          <div data-xray-line aria-hidden className="xray-line">
            <span className={`${CONTAINER} label nums relative block -translate-y-[calc(100%+0.6rem)] text-right text-white`}>
              Varredura <span data-xray-readout>0%</span>
            </span>
          </div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-700 via-navy-700/35 to-transparent" />

          <div className={`${CONTAINER} relative flex h-full flex-col justify-end pb-28 md:pb-16 lg:pb-20`}>
            <h2 data-reveal="lines" className="h1 max-w-[11em] text-balance text-white">
              Densitometria óssea e corporal
            </h2>
          </div>
        </div>
      </div>

      <div className={CONTAINER}>
        <div className="grid gap-y-8 pt-12 lg:grid-cols-12 lg:items-end lg:gap-x-12 lg:pt-16">
          <p data-reveal className="max-w-[34rem] text-pretty text-[1.12rem] text-navy-100 lg:col-span-7 lg:text-[1.25rem]">
            O mesmo equipamento faz os dois exames. Um avalia a saúde dos ossos; o outro, a composição do corpo inteiro: gordura, massa magra e densidade óssea.
          </p>
          <div data-reveal data-delay="0.1" className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <PrimaryCta location="densitometria" tone="white">
              Agendar exame
            </PrimaryCta>
            <PhoneCta location="densitometria" tone="white" />
          </div>
        </div>

        <div data-draw="top" className="mt-12 grid gap-y-12 pt-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-12 lg:pt-12">
          <article className="lg:col-span-5">
            <h3 data-reveal="lines" className="h3 text-white">
              Densitometria óssea
            </h3>
            <p data-reveal className="mt-3 text-pretty text-[0.98rem] text-navy-100">
              {o.lead}
            </p>
            <List title={o.listTitle} items={o.list} />
            <p data-reveal className="mt-6 text-[0.92rem] text-navy-200">
              {o.note}
            </p>
          </article>

          <article className="lg:col-span-7 lg:border-l lg:border-white/20 lg:pl-12">
            <h3 data-reveal="lines" className="h3 text-white">
              Densitometria corporal
            </h3>
            <p data-reveal className="mt-3 text-pretty text-[0.98rem] text-navy-100">
              {c.lead}
            </p>

            <h4 data-reveal className="label mt-7 text-navy-200">
              {c.measuresTitle}
            </h4>
            <ul data-stagger className="mt-2.5 grid border-y border-white/20 sm:grid-cols-3">
              {c.measures.map((m) => (
                <li key={m} className="border-t border-white/15 py-3 text-[0.98rem] font-medium leading-snug text-white first:border-t-0 sm:border-l sm:border-t-0 sm:px-4 sm:py-4 sm:first:border-l-0 sm:first:pl-0">
                  {m}
                </li>
              ))}
            </ul>

            <div className="grid gap-x-10 sm:grid-cols-2">
              <List title={c.listTitle} items={c.list} />
              <List title={c.audienceTitle} items={c.audience} />
            </div>

            <h4 data-reveal className="label mt-7 text-navy-200">
              Quem usa o resultado
            </h4>
            <dl data-draw="top" data-stagger className="mt-2.5">
              {APPLICATIONS.map((a) => (
                <div key={a.who} data-draw="" className="grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[minmax(0,13.5rem)_1fr]">
                  <dt className="text-[0.95rem] font-medium text-white">{a.who}</dt>
                  <dd className="text-[0.95rem] leading-snug text-navy-100">{a.what}</dd>
                </div>
              ))}
            </dl>
            <p data-reveal className="mt-6 text-[0.92rem] text-navy-200">
              {c.note}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-7">
      <h4 data-reveal className="label text-navy-200">
        {title}
      </h4>
      <ul data-draw="top" data-stagger className="mt-2.5">
        {items.map((item) => (
          <li key={item} data-draw="" className="py-2.5 text-[0.95rem] leading-snug text-white">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
