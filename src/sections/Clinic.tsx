import type { Photo } from "../data/site";
import { CONTAINER, Picture } from "../components/ui";

/* Fatos do flyer de serviços, sem adjetivo. */
const FACTS = [
  { k: "Laudo", v: "Raio-X digital com laudo médico" },
  { k: "Público", v: "Atendimento adulto e infantil" },
  { k: "Agendamento", v: "Exames com hora marcada" },
  { k: "Região", v: "Cotia e região" },
];

/* Fotos da clínica; atendimento, sala de raio-X e mamógrafo trocados a pedido da clínica em 04/12/2026. */
const GALLERY: { name: Photo; wide?: boolean; alt: string; caption: string; position?: string }[] = [
  { name: "atendimento", alt: "Profissional da Cavalcante Radiologia posicionando o equipamento de raio-X para o exame de uma paciente", caption: "Atendimento na sala de raio-X", position: "50% 30%" },
  { name: "sala-rx", alt: "Sala de raio-X digital, com a mesa de exame e o equipamento", caption: "Sala de raio-X digital", position: "50% 55%" },
  { name: "densitometro", alt: "Equipamento de densitometria óssea e corporal", caption: "Equipamento de densitometria" },
  { name: "mamografo", alt: "Mamógrafo digital da Cavalcante Radiologia", caption: "Mamógrafo digital", position: "70% 50%" },
];

/*
 * A clínica em fotos reais. No desktop, a seção fica presa e as fotos passam na horizontal conforme a
 * rolagem (src/lib/motion.ts, gallery()); no celular, a galeria é arrastada com o dedo.
 * Título e frase vêm do material da clínica: "Na Cavalcante seu exame é feito com conforto e segurança"
 * (vídeo) e "Cuidar da sua saúde é a nossa prioridade!" (flyer).
 */
export function Clinic() {
  return (
    <section id="clinica" className="overflow-x-clip bg-white pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-0">
      <div data-hscroll className="lg:flex lg:h-[100svh] lg:flex-col lg:justify-center">
        <div className={`${CONTAINER} w-full`}>
          <div className="grid gap-y-4 lg:grid-cols-12 lg:items-end lg:gap-x-12">
            <h2 data-reveal="lines" className="h2 text-balance text-navy-500 lg:col-span-7">
              Seu exame feito com conforto e segurança
            </h2>
            <p data-reveal className="max-w-[30rem] text-pretty text-ink-muted lg:col-span-4 lg:col-start-9">
              Cuidar da sua saúde é a nossa prioridade. Estas são as salas e os equipamentos em que os exames são feitos.
            </p>
          </div>
        </div>

        <div
          data-hscroll-track
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 sm:scroll-px-8 sm:px-8 lg:mt-12 lg:snap-none lg:gap-6 lg:overflow-visible lg:px-[max(2rem,calc((100vw-76rem)/2+2rem))]"
        >
          {GALLERY.map((g, i) => (
            <figure key={g.name} className={`shrink-0 snap-start ${g.wide ? "w-[88vw] sm:w-[70vw]" : "w-[74vw] sm:w-[42vw]"} lg:w-auto`}>
              <Picture
                name={g.name}
                scanDelay={i * 0.12}
                sizes={g.wide ? "(min-width: 1024px) 1000px, 88vw" : "(min-width: 1024px) 460px, 74vw"}
                alt={g.alt}
                position={g.position}
                className={`${g.wide ? "aspect-[16/9]" : "aspect-[4/5]"} w-full lg:h-[56svh] lg:w-auto`}
              />
              <figcaption className="mt-2.5 text-[0.86rem] leading-snug text-ink-muted">{g.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className={`${CONTAINER} mt-6 hidden w-full lg:block`}>
          <div aria-hidden className="h-px w-full bg-rule">
            <div data-hscroll-bar className="h-full w-full origin-left scale-x-0 bg-navy-500" />
          </div>
        </div>
      </div>

      <div className={CONTAINER}>
        <dl data-draw="strong" data-stagger className="mt-10 grid sm:grid-cols-2 lg:mt-4 lg:grid-cols-4">
          {FACTS.map((f) => (
            <div key={f.k} className="border-b border-rule py-4 sm:pr-6 lg:border-b-0 lg:border-l lg:px-6 lg:py-5 lg:first:border-l-0 lg:first:pl-0">
              <dt className="label text-ink-muted">{f.k}</dt>
              <dd className="mt-1 font-medium leading-snug text-navy-500">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
