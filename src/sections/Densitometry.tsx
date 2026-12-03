import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "@phosphor-icons/react";
import { APPLICATIONS, DENSITOMETRY, photo } from "../data/site";
import { ClipReveal, CurveTop, EASE_SOFT, Kicker, ParallaxImage, Reveal, SplitWords } from "../components/motion";
import { PhoneCta, PrimaryCta } from "../components/cta";
import { Trefoil } from "../components/brand";

const ROOM = photo("sala-densitometria");
const DETAIL = photo("densitometro-detalhe");

type Tab = "corporal" | "ossea";
const TABS: Tab[] = ["corporal", "ossea"];

/*
 * "Sala escura": bloco azul-escuro em que as fotos e os textos acendem. Textos do folder de densitometria.
 * Sem evento de medição ao trocar de aba (o nome do exame é dado de saúde).
 */
export function Densitometry() {
  const [tab, setTab] = useState<Tab>("corporal");
  const refs = useRef<Record<Tab, HTMLButtonElement | null>>({ corporal: null, ossea: null });

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next: Tab = tab === "corporal" ? "ossea" : "corporal";
    setTab(next);
    refs.current[next]?.focus();
  };

  return (
    <section id="densitometria" className="on-dark relative overflow-x-clip bg-navy-600 pb-28 pt-14 text-white sm:pb-40 lg:pb-48 sm:pt-20">
      <CurveTop fill="#111A4E" />
      <Trefoil className="pointer-events-none absolute -right-48 top-28 h-[36rem] w-[36rem] animate-spin-slow text-white/[0.035]" />

      {/* No celular: título, fotos, conteúdo. No desktop: fotos à esquerda (fixas na rolagem), título e conteúdo à direita. */}
      <div className="relative mx-auto grid max-w-[88rem] gap-y-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-0 lg:px-12">
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <Kicker tone="soft">Densitometria</Kicker>
          <h2 className="font-display display-lg mt-6 text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.02] tracking-tightest text-white">
            <SplitWords text="Densitometria" className="block" />
            <SplitWords text="*óssea e corporal*" delay={0.12} className="block" accentClassName="italic text-navy-200" />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[36rem] text-pretty text-[17.5px] leading-relaxed text-navy-100 lg:text-[18.5px]">
              O mesmo equipamento faz os dois exames. Escolha um para ver quando ele é indicado.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="relative mx-auto max-w-[440px] pb-12 lg:sticky lg:top-28 lg:max-w-none">
            <ClipReveal from="bottom" className="aspect-[4/5] w-[84%] shadow-glow">
              <ParallaxImage
                {...ROOM}
                sizes="(min-width: 1024px) 32vw, 80vw"
                alt="Sala de densitometria da Cavalcante Radiologia, com o equipamento e um painel de paisagem na parede"
                amount={4}
                className="film-left h-full w-full bg-navy-700"
              />
            </ClipReveal>
            <div className="absolute bottom-0 right-0 w-[46%]">
              <ClipReveal from="bottom" delay={0.25} radius={22} className="aspect-[4/5] shadow-glow ring-[5px] ring-navy-600 [border-radius:22px]">
                <ParallaxImage
                  {...DETAIL}
                  sizes="(min-width: 1024px) 18vw, 40vw"
                  alt="Detalhe do painel do equipamento de densitometria durante um exame"
                  amount={3}
                  position="35% 40%"
                  className="h-full w-full rounded-[22px] bg-navy-700"
                />
              </ClipReveal>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2">
          <Reveal delay={0.15}>
            <div role="tablist" aria-label="Tipo de densitometria" onKeyDown={onKey} className="inline-flex rounded-full border border-white/20 bg-navy-700 p-1.5 lg:mt-8">
              {TABS.map((t) => {
                const on = tab === t;
                return (
                  <button
                    key={t}
                    ref={(el) => (refs.current[t] = el)}
                    type="button"
                    role="tab"
                    id={`tab-${t}`}
                    aria-selected={on}
                    aria-controls={`painel-${t}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setTab(t)}
                    className={`relative h-12 rounded-full px-6 text-[15.5px] font-semibold transition-colors duration-500 sm:px-8 ${on ? "text-navy-600" : "text-white hover:text-navy-100"}`}
                  >
                    {on && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-white" transition={{ duration: 0.6, ease: EASE_SOFT }} />}
                    <span className="relative">{DENSITOMETRY[t].label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                role="tabpanel"
                id={`painel-${tab}`}
                aria-labelledby={`tab-${tab}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: EASE_SOFT }}
              >
                {tab === "corporal" ? <Corporal /> : <Ossea />}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <PrimaryCta location="densitometria" tone="white">
              Agendar exame
            </PrimaryCta>
            <PhoneCta location="densitometria" tone="white" />
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="caps text-navy-200">{title}</h4>
      <ul className="mt-4 grid gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[16.5px] leading-snug text-white">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-500 text-white">
              <Check weight="bold" className="h-3.5 w-3.5" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Corporal() {
  const d = DENSITOMETRY.corporal;
  return (
    <>
      <h3 className="font-display text-[1.75rem] leading-tight text-white sm:text-[2.2rem]">{d.title}</h3>
      <p className="mt-4 max-w-[40rem] text-pretty text-[17px] leading-relaxed text-navy-100 lg:text-[18px]">{d.lead}</p>

      <h4 className="caps mt-9 text-navy-200">{d.measuresTitle}</h4>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {d.measures.map((m) => (
          <li key={m} className="rounded-[1.25rem] border border-white/15 bg-white/[0.06] px-5 py-4 text-[16px] font-semibold leading-snug text-white">
            {m}
          </li>
        ))}
      </ul>

      <div className="mt-9 grid gap-9 sm:grid-cols-2">
        <CheckList title={d.listTitle} items={d.list} />
        <CheckList title={d.audienceTitle} items={d.audience} />
      </div>

      <h4 className="caps mt-10 text-navy-200">Quem usa o resultado</h4>
      <dl className="mt-3 border-t border-white/15">
        {APPLICATIONS.map((a) => (
          <div key={a.who} className="grid gap-1 border-b border-white/15 py-4 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-6">
            <dt className="text-[16.5px] font-semibold text-white">{a.who}</dt>
            <dd className="text-[16.5px] leading-snug text-navy-100">{a.what}</dd>
          </div>
        ))}
      </dl>

      <p className="font-display mt-8 text-[1.3rem] italic leading-snug text-white sm:text-[1.45rem]">{d.note}</p>
    </>
  );
}

function Ossea() {
  const d = DENSITOMETRY.ossea;
  return (
    <>
      <h3 className="font-display text-[1.75rem] leading-tight text-white sm:text-[2.2rem]">{d.title}</h3>
      <p className="mt-4 max-w-[40rem] text-pretty text-[17px] leading-relaxed text-navy-100 lg:text-[18px]">{d.lead}</p>
      <div className="mt-9 max-w-[34rem]">
        <CheckList title={d.listTitle} items={d.list} />
      </div>
      <p className="font-display mt-8 text-[1.3rem] italic leading-snug text-white sm:text-[1.45rem]">{d.note}</p>
    </>
  );
}
