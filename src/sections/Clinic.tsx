import { CONTAINER, Picture } from "../components/ui";

/* Fatos do flyer de serviços, sem adjetivo. */
const FACTS = [
  { k: "Laudo", v: "Raio-X digital com laudo médico" },
  { k: "Público", v: "Atendimento adulto e infantil" },
  { k: "Agendamento", v: "Exames com hora marcada" },
  { k: "Região", v: "Cotia e região" },
];

/*
 * Fotos reais da clínica, lado a lado na mesma altura, abrindo em sequência com a varredura e deslizando
 * em velocidades diferentes na rolagem. Título e frase vêm do material dela: "Na Cavalcante seu exame é feito
 * com conforto e segurança" (vídeo) e "Cuidar da sua saúde é a nossa prioridade!" (flyer).
 */
export function Clinic() {
  return (
    <section id="clinica" className="overflow-hidden bg-white py-16 sm:py-20 lg:py-28">
      <div className={CONTAINER}>
        <div className="grid gap-y-4 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <h2 data-reveal="lines" className="h2 text-balance text-navy-500 lg:col-span-6">
            Seu exame feito com conforto e segurança
          </h2>
          <p data-reveal className="max-w-[30rem] text-pretty text-ink-muted lg:col-span-5 lg:col-start-8">
            Cuidar da sua saúde é a nossa prioridade. Estas são as salas e os equipamentos em que os exames são feitos.
          </p>
        </div>

        {/* Proporções 4:5, 16:9 e 4:5: com essas larguras relativas, as três fotos ficam com a mesma altura. */}
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:mt-12 lg:grid-cols-[0.8fr_1.7778fr_0.8fr] lg:gap-x-6">
          <figure>
            <Picture
              name="atendimento"
              parallax={6}
              scanDelay={0.12}
              sizes="(min-width: 1024px) 270px, 46vw"
              alt="Profissional da Cavalcante Radiologia conversando com uma paciente na sala de densitometria"
              position="50% 30%"
              className="aspect-[4/5] w-full"
            />
            <figcaption data-reveal className="mt-2.5 text-[0.86rem] leading-snug text-ink-muted">
              Conversa antes do exame
            </figcaption>
          </figure>
          <figure className="order-first col-span-2 lg:order-none lg:col-span-1">
            <Picture name="sala-raio-x" parallax={3} sizes="(min-width: 1024px) 600px, 92vw" alt="Sala de raio-X digital, com a mesa de exame e o equipamento" className="aspect-[16/9] w-full" />
            <figcaption data-reveal className="mt-2.5 text-[0.86rem] leading-snug text-ink-muted">
              Sala de raio-X digital
            </figcaption>
          </figure>
          <figure>
            <Picture
              name="densitometro"
              parallax={6}
              scanDelay={0.24}
              sizes="(min-width: 1024px) 270px, 46vw"
              alt="Equipamento de densitometria óssea e corporal"
              className="aspect-[4/5] w-full"
            />
            <figcaption data-reveal className="mt-2.5 text-[0.86rem] leading-snug text-ink-muted">
              Equipamento de densitometria
            </figcaption>
          </figure>
        </div>

        <dl data-draw="strong" data-stagger className="mt-10 grid sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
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
