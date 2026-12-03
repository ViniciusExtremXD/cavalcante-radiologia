import { Baby, CalendarCheck, FileText, MapTrifold } from "@phosphor-icons/react";
import { photo } from "../data/site";
import { ClipReveal, CurveTop, Kicker, ParallaxImage, Reveal, SplitWords } from "../components/motion";

const CARE = photo("atendimento");
const XRAY = photo("sala-raio-x");
const DEXA = photo("densitometro");

/* Fatos do flyer de serviços, sem adjetivo. */
const FACTS = [
  { icon: FileText, text: "Raio-X digital com laudo médico" },
  { icon: Baby, text: "Atendimento adulto e infantil" },
  { icon: CalendarCheck, text: "Exames com hora marcada" },
  { icon: MapTrifold, text: "Cotia e região" },
];

/*
 * Fotos reais da clínica. Título e frase vêm do material dela: "Na Cavalcante seu exame é feito com conforto
 * e segurança" (vídeo) e "Cuidar da sua saúde é a nossa prioridade!" (flyer do convênio).
 */
export function Clinic() {
  return (
    <section id="clinica" className="relative overflow-x-clip bg-white pb-28 pt-14 sm:pb-40 lg:pb-48 sm:pt-20">
      <CurveTop fill="#FFFFFF" />
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Kicker>A clínica</Kicker>
            <h2 className="font-display display-lg mt-6 text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.02] tracking-tightest text-navy-500">
              <SplitWords text="Seu exame com" className="block" />
              <SplitWords text="*conforto e segurança*" delay={0.12} className="block" accentClassName="italic text-navy-400" />
            </h2>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-[30rem] text-pretty text-[17.5px] leading-relaxed text-ink-soft lg:text-[18.5px]">
              Cuidar da sua saúde é a nossa prioridade. Veja as salas e os equipamentos em que os exames são feitos.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-x-8">
          <figure className="sm:col-span-2 lg:col-span-5 lg:row-span-2">
            <ClipReveal from="bottom" className="aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5]">
              <ParallaxImage
                {...CARE}
                sizes="(min-width: 1024px) 38vw, 92vw"
                alt="Profissional da Cavalcante Radiologia conversando com uma paciente na sala de densitometria"
                amount={4}
                position="50% 30%"
                className="film h-full w-full bg-paper-300"
              />
            </ClipReveal>
            <figcaption className="mt-3 text-[14.5px] text-ink-soft">Conversa antes do exame, na sala de densitometria</figcaption>
          </figure>

          <figure className="sm:col-span-2 lg:col-span-7">
            <ClipReveal from="bottom" delay={0.1} className="aspect-[16/9]">
              <ParallaxImage
                {...XRAY}
                sizes="(min-width: 1024px) 52vw, 92vw"
                alt="Sala de raio-X digital, com a mesa de exame e o equipamento"
                amount={4}
                className="film h-full w-full bg-paper-300"
              />
            </ClipReveal>
            <figcaption className="mt-3 text-[14.5px] text-ink-soft">Sala de raio-X digital</figcaption>
          </figure>

          <figure className="lg:col-span-3">
            <ClipReveal from="bottom" delay={0.15} className="aspect-[4/5]">
              <ParallaxImage
                {...DEXA}
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
                alt="Equipamento de densitometria óssea e corporal"
                amount={3}
                className="film h-full w-full bg-paper-300"
              />
            </ClipReveal>
            <figcaption className="mt-3 text-[14.5px] text-ink-soft">Equipamento de densitometria óssea e corporal</figcaption>
          </figure>

          <Reveal delay={0.2} className="flex flex-col justify-center rounded-[1.6rem] bg-paper p-7 sm:p-8 lg:col-span-4">
            <ul className="grid gap-5">
              {FACTS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4 text-[16.5px] font-semibold leading-snug text-navy-500">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-navy-500 shadow-soft">
                    <Icon weight="regular" className="h-5 w-5" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
