import { PANORAMICS, assetUrl } from "../data/site";
import { PhoneCta, PrimaryCta } from "../components/cta";
import { XrayScene } from "../components/xray";
import { CONTAINER } from "../components/ui";

/*
 * Escanometria e RX panorâmicos (pedido da clínica): seção como a da densitometria, com a sala de raio-X
 * na varredura e exemplos reais dos três exames (cards do catálogo da clínica).
 */
export function Panoramics() {
  return (
    <section id="panoramicos" className="on-dark bg-navy-600 pb-16 text-white sm:pb-20 lg:pb-28">
      <XrayScene name="sala-rx" alt="Sala de raio-X digital da Cavalcante Radiologia, com a mesa de exame e o equipamento" title="Escanometria e RX panorâmicos" position="50% 52%" />

      <div className={CONTAINER}>
        <div className="grid gap-y-8 pt-12 lg:grid-cols-12 lg:items-end lg:gap-x-12 lg:pt-16">
          <p data-reveal className="max-w-[34rem] text-pretty text-[1.12rem] text-navy-100 lg:col-span-7 lg:text-[1.25rem]">
            Exames feitos na sala de raio-X digital, que mostram a coluna ou as pernas inteiras em uma única imagem.
          </p>
          <div data-reveal data-delay="0.1" className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <PrimaryCta location="panoramicos" tone="white">
              Agendar exame
            </PrimaryCta>
            <PhoneCta location="panoramicos" tone="white" />
          </div>
        </div>

        {/* Exemplos reais de exame, no negatoscópio: fundo preto, imagem inteira (sem corte). */}
        <ul data-stagger className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {PANORAMICS.map((p) => (
            <li key={p.name}>
              <figure>
                <div data-scan="" className="relative flex h-[380px] items-center justify-center gap-1 overflow-hidden rounded-[4px] bg-black sm:h-[420px] lg:h-[460px]">
                  {p.images.map((img) => (
                    <img
                      key={img.file}
                      src={assetUrl(`images/${img.file}`)}
                      width={img.width}
                      height={img.height}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-auto min-w-0 object-contain"
                    />
                  ))}
                </div>
                <figcaption data-draw="top" className="mt-5 pt-5">
                  <h3 className="h3 text-white">{p.name}</h3>
                  <p className="mt-2 text-pretty text-[0.98rem] text-navy-100">{p.text}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
