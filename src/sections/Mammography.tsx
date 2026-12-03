import { MAMMOGRAPHY } from "../data/site";
import { PhoneCta, PrimaryCta } from "../components/cta";
import { CONTAINER } from "../components/ui";

/*
 * Mamografia em destaque (pedido da clínica): serviço novo, no rosa do flyer da mamografia.
 * Falta a foto do mamógrafo; quando chegar, entra uma XrayScene no topo desta seção, como na densitometria.
 */
export function Mammography() {
  return (
    <section id="mamografia" className="relative overflow-hidden bg-pink-50 py-16 sm:py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-pink-500" />
      <div className={`${CONTAINER} grid gap-y-10 lg:grid-cols-12 lg:gap-x-12`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <p data-reveal className="label inline-flex items-center gap-2 text-pink-600">
              <span aria-hidden className="pulse h-2 w-2 rounded-full bg-pink-500" />
              Novo na Cavalcante
            </p>
            <h2 data-reveal="lines" className="h1 mt-4 text-balance text-pink-500">
              Mamografia digital
            </h2>
            <p data-reveal className="mt-6 max-w-[30rem] text-pretty text-[1.1rem] text-ink-muted lg:text-[1.2rem]">
              {MAMMOGRAPHY.lead}
            </p>
            <div data-reveal data-delay="0.1" className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryCta location="mamografia">Agendar mamografia</PrimaryCta>
              <PhoneCta location="mamografia" />
            </div>
          </div>
        </div>

        <ul data-draw="strong" data-stagger className="grid self-start [--line-strong:#D91267] sm:grid-cols-2 sm:gap-x-10 lg:col-span-7">
          {MAMMOGRAPHY.points.map((pt) => (
            <li key={pt.title} data-draw="" className="py-6 sm:py-8">
              <h3 className="h3 text-navy-500">{pt.title}</h3>
              <p className="mt-2 text-pretty text-[0.98rem] text-ink-muted">{pt.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
