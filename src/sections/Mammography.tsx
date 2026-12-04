import { MAMMOGRAPHY } from "../data/site";
import { PhoneCta, PrimaryCta } from "../components/cta";
import { XrayScene } from "../components/xray";
import { CONTAINER } from "../components/ui";

/*
 * Mamografia em destaque (pedido da clínica): abre com a sala do mamógrafo na varredura, como a densitometria,
 * e segue no rosa do flyer da mamografia. Textos enviados pela clínica em 04/12/2026.
 */
export function Mammography() {
  return (
    <section id="mamografia" className="bg-pink-50 pb-16 sm:pb-20 lg:pb-28">
      <XrayScene name="sala-mamografia" alt="Sala de mamografia da Cavalcante Radiologia, com o mamógrafo digital" title="Mamografia digital" position="55% 48%" />
      <div aria-hidden className="h-1 bg-pink-500" />

      <div className={`${CONTAINER} grid gap-y-10 pt-12 lg:grid-cols-12 lg:gap-x-12 lg:pt-16`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <p data-reveal className="label inline-flex items-center gap-2 text-pink-600">
              <span aria-hidden className="pulse h-2 w-2 rounded-full bg-pink-500" />
              Novo na Cavalcante
            </p>
            <p data-reveal className="mt-4 max-w-[30rem] text-pretty text-[1.15rem] text-ink lg:text-[1.25rem]">
              {MAMMOGRAPHY.lead}
            </p>
            <div data-reveal data-delay="0.1" className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryCta location="mamografia">Agendar mamografia</PrimaryCta>
              <PhoneCta location="mamografia" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul data-draw="strong" data-stagger className="grid [--line-strong:#D91267] sm:grid-cols-2 sm:gap-x-10">
            {MAMMOGRAPHY.points.map((pt) => (
              <li key={pt.title} data-draw="" className="py-6 sm:py-8">
                <h3 className="h3 text-navy-500">{pt.title}</h3>
                <p className="mt-2 text-pretty text-[0.98rem] text-ink-muted">{pt.text}</p>
              </li>
            ))}
          </ul>

          <dl data-stagger className="mt-10 grid gap-y-8 sm:grid-cols-[minmax(0,12rem)_1fr] sm:gap-x-10">
            <dt className="h3 text-pink-600">Quando é indicada</dt>
            <dd data-draw="" className="pb-6 text-pretty text-ink">
              {MAMMOGRAPHY.when}
            </dd>
            <dt className="h3 text-pink-600">Para quem é indicada</dt>
            <dd className="text-ink">
              <ul className="grid gap-3">
                {MAMMOGRAPHY.forWhom.map((f) => (
                  <li key={f} className="flex gap-3 text-pretty">
                    <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-pink-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
