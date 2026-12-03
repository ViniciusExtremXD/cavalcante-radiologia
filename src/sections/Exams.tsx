import { CLINIC, EXAMS, photo } from "../data/site";
import { ClipReveal, Kicker, ParallaxImage, Reveal, SplitWords } from "../components/motion";
import { PhoneCta, PrimaryCta, TextLink } from "../components/cta";

const ROOM = photo("sala-raio-x");

/*
 * Lista de exames, tudo visível de uma vez (sem abre-e-fecha): os textos são curtos e o público inclui
 * gente que não vai sair clicando para descobrir. Botões com a mesma mensagem e o mesmo `location` ("exames").
 */
export function Exams() {
  return (
    <section id="exames" className="relative border-t border-navy-500/15 bg-white pb-28 pt-16 sm:pb-40 sm:pt-24 lg:pb-48">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Kicker>Exames</Kicker>
            <h2 className="font-display display-lg mt-6 text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.02] tracking-tightest text-navy-500">
              <SplitWords text="O que você" className="block" />
              <SplitWords text="pode *fazer aqui*" delay={0.12} className="block" accentClassName="italic text-navy-400" />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[30rem] text-pretty text-[17.5px] leading-relaxed text-ink-soft lg:text-[18.5px]">
                Exames de imagem para adultos e crianças, com hora marcada. O convênio {CLINIC.insurance} cobre os exames marcados na lista.
              </p>
            </Reveal>

            <figure className="mt-10 hidden lg:block">
              <ClipReveal from="bottom" className="aspect-[16/10]">
                <ParallaxImage
                  {...ROOM}
                  sizes="(min-width: 1024px) 36vw, 90vw"
                  alt="Sala de raio-X digital da Cavalcante Radiologia, com a mesa de exame e o equipamento"
                  amount={4}
                  className="film h-full w-full bg-paper-300"
                />
              </ClipReveal>
              <figcaption className="mt-3 text-[14px] text-ink-soft">Sala de raio-X digital</figcaption>
            </figure>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-navy-500/15">
            {EXAMS.map((e, i) => (
              <Reveal as="li" key={e.id} delay={i * 0.04} className="border-b border-navy-500/15 py-7 sm:py-8">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h3 className="font-display text-[1.65rem] leading-tight text-navy-500 sm:text-[2.1rem]">{e.name}</h3>
                  {e.insured && (
                    <span className="inline-flex h-8 items-center rounded-full bg-navy-50 px-3.5 text-[13px] font-semibold text-navy-500">{CLINIC.insurance}</span>
                  )}
                </div>
                <p className="caps mt-2 text-ink-soft">{e.short}</p>
                {e.text.map((t) => (
                  <p key={t} className="mt-3 max-w-[40rem] text-pretty text-[17px] leading-relaxed text-ink-soft lg:text-[18px]">
                    {t}
                  </p>
                ))}
                {e.more && (
                  <TextLink href={e.more.href} className="mt-2">
                    {e.more.label}
                  </TextLink>
                )}
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-10 flex flex-wrap items-center gap-3">
            <PrimaryCta location="exames">Agendar exame</PrimaryCta>
            <PhoneCta location="exames" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
