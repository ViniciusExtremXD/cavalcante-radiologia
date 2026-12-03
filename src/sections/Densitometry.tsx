import { APPLICATIONS, DENSITOMETRY } from "../data/site";
import { PhoneCta, PrimaryCta } from "../components/cta";
import { CONTAINER, Picture } from "../components/ui";

/*
 * Único bloco escuro do miolo do site (a sala de exame). Ao chegar, ele abre até as bordas da tela
 * (data-expand). Os dois exames ficam lado a lado, sem abas: quem chega com um pedido médico compara
 * os dois de uma vez. Textos do folder de densitometria.
 */
export function Densitometry() {
  const c = DENSITOMETRY.corporal;
  const o = DENSITOMETRY.ossea;
  return (
    <section id="densitometria" data-expand className="on-dark bg-navy-600 py-16 text-white sm:py-20 lg:py-28">
      <div className={CONTAINER}>
        <div className="grid gap-y-9 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <div className="lg:col-span-5">
            <h2 data-reveal="lines" className="h2 text-balance text-white">
              Densitometria óssea e corporal
            </h2>
            <p data-reveal className="mt-4 max-w-[27rem] text-pretty text-navy-100">
              O mesmo equipamento faz os dois exames. Um avalia a saúde dos ossos; o outro, a composição do corpo inteiro.
            </p>
            <div data-reveal data-delay="0.1" className="mt-7 flex flex-wrap items-center gap-3">
              <PrimaryCta location="densitometria" tone="white">
                Agendar exame
              </PrimaryCta>
              <PhoneCta location="densitometria" tone="white" />
            </div>
          </div>
          <figure className="lg:col-span-7">
            <Picture
              name="sala-densitometria"
              parallax={5}
              sizes="(min-width: 1024px) 660px, 92vw"
              alt="Sala de densitometria da Cavalcante Radiologia, com o equipamento e um painel de paisagem na parede"
              position="50% 62%"
              className="aspect-[16/10] w-full lg:aspect-[16/9]"
            />
            <figcaption data-reveal className="mt-2.5 text-[0.86rem] text-navy-200">
              Sala de densitometria da clínica
            </figcaption>
          </figure>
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
            <Picture
              name="densitometro-detalhe"
              parallax={4}
              sizes="(min-width: 1024px) 460px, 92vw"
              alt="Detalhe do painel do equipamento de densitometria durante um exame"
              position="35% 42%"
              className="mt-8 hidden aspect-[16/10] w-full lg:block"
            />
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
