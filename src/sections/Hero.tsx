import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { Clock, IdentificationCard, MapPin } from "@phosphor-icons/react";
import { useElementProgress } from "../lib/scroll-progress";
import { useCalm } from "../lib/motion-pref";
import { useToday } from "../lib/today";
import { CLINIC, MARQUEE, WEEK, photo } from "../data/site";
import { EASE_IN_OUT, EASE_SOFT, SplitWords, VelocityMarquee } from "../components/motion";
import { MapsLink, PhoneCta, PrimaryCta } from "../components/cta";
import { Trefoil } from "../components/brand";

const HERO = photo("tecnica-radiografia");

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const calm = useCalm();
  const p = useElementProgress(ref, ["start start", "end start"]);
  const textY = useTransform(p, [0, 1], ["0%", calm ? "0%" : "10%"]);
  const photoY = useTransform(p, [0, 1], ["0%", calm ? "0%" : "-6%"]);

  return (
    <section id="topo" ref={ref} className="relative isolate overflow-hidden bg-paper pt-[5.75rem] sm:pt-28 lg:pt-32">
      {/* Luz branca de negatoscópio atrás da foto */}
      <div className="glow absolute -right-52 -top-40 -z-10 h-[1100px] w-[1100px] [--glow-a:1] [--glow:255_255_255]" />

      <div className="mx-auto grid max-w-[88rem] grid-cols-[minmax(0,1fr)] gap-y-12 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-x-14 lg:px-12 lg:pb-24">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease: EASE_SOFT }}
            className="caps flex flex-wrap items-center gap-x-2.5 gap-y-1 text-navy-500"
          >
            Radiologia em Cotia
            <span className="hidden items-center gap-x-2.5 min-[420px]:inline-flex">
              <Trefoil className="h-3.5 w-3.5 text-red-500" /> Adulto e infantil
            </span>
          </motion.p>

          <h1 className="font-display display-lg mt-5 text-[clamp(2.15rem,10.4vw,5.5rem)] leading-[0.98] tracking-tightest text-navy-500 lg:mt-7 lg:text-[clamp(3.6rem,5.9vw,5.6rem)]">
            <SplitWords text="Raio-X," immediate={ready} delay={0.1} className="block" />
            <SplitWords text="densitometria" immediate={ready} delay={0.2} className="block" />
            <SplitWords text="e mamografia" immediate={ready} delay={0.3} className="block" />
            <SplitWords text="*em Cotia*" immediate={ready} delay={0.42} className="block" accentClassName="italic text-red-500" />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.1, ease: EASE_SOFT, delay: 0.7 }}
          >
            <p className="mt-6 max-w-[35rem] text-pretty text-[17.5px] leading-relaxed text-ink-soft lg:mt-8 lg:text-[19px]">
              Raio-X digital com laudo médico, densitometria óssea e corporal e mamografia digital. Atendimento com hora marcada, no Centro de Cotia.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryCta location="hero">Agendar exame</PrimaryCta>
              <PhoneCta location="hero" />
            </div>

            <ul className="mt-10 grid gap-x-8 gap-y-1 border-t border-navy-500/15 pt-4 text-[15px] text-ink sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <li>
                <MapsLink location="hero" className="group flex min-h-[48px] items-center gap-3">
                  <MapPin weight="fill" className="h-5 w-5 shrink-0 text-navy-400" />
                  <span>
                    <span className="font-semibold underline decoration-navy-500/30 underline-offset-4 transition-colors group-hover:decoration-navy-500">{CLINIC.address.street}</span>
                    <span className="block text-[14px] text-ink-soft">Centro de Cotia</span>
                  </span>
                </MapsLink>
              </li>
              <li>
                <a href="#convenio" className="group flex min-h-[48px] items-center gap-3">
                  <IdentificationCard weight="fill" className="h-5 w-5 shrink-0 text-navy-400" />
                  <span>
                    <span className="font-semibold underline decoration-navy-500/30 underline-offset-4 transition-colors group-hover:decoration-navy-500">Convênio {CLINIC.insurance}</span>
                    <span className="block text-[14px] text-ink-soft">Raio-X, mamografia e densitometria</span>
                  </span>
                </a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* A foto é um filme no negatoscópio: painel branco aceso atrás, chanfro na borda, etiqueta com o horário */}
        <motion.div style={{ y: photoY }} className="relative lg:col-span-5">
          <div className="relative mx-auto w-[calc(100%-1.5rem)] max-w-[430px] lg:ml-auto lg:mr-2 lg:max-w-[500px]">
            <motion.div
              aria-hidden
              className="absolute -inset-3 translate-x-2 translate-y-3 rounded-[2.2rem] bg-white shadow-card sm:-inset-4 sm:translate-x-3 sm:translate-y-4"
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : undefined}
              transition={{ duration: 1.2, delay: 0.3 }}
            />
            <motion.div
              initial={{ clipPath: "inset(100% 0% 0% 0% round 26px)" }}
              animate={ready ? { clipPath: "inset(0% 0% 0% 0% round 26px)" } : undefined}
              transition={{ duration: 1.5, ease: EASE_IN_OUT, delay: 0.2 }}
              className="relative"
            >
              <div className="film aspect-[4/5] overflow-hidden bg-paper-300">
                <motion.img
                  src={HERO.src}
                  srcSet={HERO.srcSet}
                  sizes="(min-width: 1024px) 520px, 92vw"
                  width={HERO.width}
                  height={HERO.height}
                  alt="Profissional da Cavalcante Radiologia conferindo uma radiografia de tórax contra a luz"
                  {...{ fetchpriority: "high" }}
                  className="h-full w-full object-cover object-[60%_30%]"
                  /* A imagem "revela": começa em preto e branco, como o filme, e ganha cor */
                  initial={{ scale: 1.12, filter: "grayscale(1) contrast(1.15)" }}
                  animate={ready ? { scale: 1, filter: "grayscale(0) contrast(1)" } : undefined}
                  transition={{ duration: 2.4, ease: EASE_SOFT, delay: 0.25 }}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 1, ease: EASE_SOFT, delay: 1.2 }}
              className="absolute -bottom-7 -left-4 max-w-[270px] rounded-[1.4rem] bg-navy-500 px-5 py-4 text-white shadow-navy sm:-left-8"
            >
              <TodayCard />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Faixa com os exames: já em fundo branco, emenda direto na seção de exames (sem curva) */}
      <div className="relative mt-6 border-t border-navy-500/15 bg-white py-5 sm:py-6">
        <VelocityMarquee baseVelocity={-0.5}>
          {MARQUEE.map((m) => (
            <span key={m} className="flex items-center">
              <span className="font-display px-7 text-[1.55rem] italic tracking-tight text-navy-400 sm:px-10 sm:text-[2.2rem]">{m}</span>
              <Trefoil className="h-4 w-4 text-red-500 sm:h-5 sm:w-5" />
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}

/* Horário de hoje (calculado no navegador). No HTML pré-renderizado sai o horário da semana. */
function TodayCard() {
  const day = useToday();
  if (day === null) {
    return (
      <>
        <p className="caps flex items-center gap-2 text-navy-200">
          <Clock weight="fill" className="h-4 w-4" /> Atendimento
        </p>
        <p className="mt-1.5 text-[15px] font-semibold leading-snug">Seg. a sex.: 08h às 12h e 14h às 16h</p>
        <p className="text-[15px] font-semibold leading-snug">Sábado: 08h às 11h</p>
      </>
    );
  }
  const today = WEEK[day];
  return (
    <>
      <p className="caps flex items-center gap-2 text-navy-200">
        <Clock weight="fill" className="h-4 w-4" /> Hoje, {today.label}
      </p>
      {today.slots.length ? (
        <p className="mt-1.5 text-[16px] font-semibold leading-snug">{today.slots.join(" e ")}</p>
      ) : (
        <p className="mt-1.5 text-[15px] font-semibold leading-snug">Sem atendimento hoje. Voltamos na segunda, às 08h.</p>
      )}
      <p className="mt-0.5 text-[13.5px] text-navy-200">Exames com hora marcada</p>
    </>
  );
}
