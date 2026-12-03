import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "@phosphor-icons/react";
import { FAQ, QUESTION_WA_MESSAGE, noBreakPhone } from "../data/site";
import { CurveTop, EASE_SOFT, Kicker, Reveal, SplitWords } from "../components/motion";
import { PrimaryCta } from "../components/cta";

/* Sem evento de medição ao abrir uma pergunta: o texto das perguntas fala de exames (dado de saúde). */
export function Faq() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section id="duvidas" className="relative overflow-x-clip bg-paper pb-28 pt-14 sm:pb-40 lg:pb-48 sm:pt-20">
      <CurveTop fill="#F5F7FB" />
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Kicker>Dúvidas</Kicker>
            <h2 className="font-display display-lg mt-6 text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.02] tracking-tightest text-navy-500">
              <SplitWords text="Antes de" className="block" />
              <SplitWords text="*marcar o exame*" delay={0.12} className="block" accentClassName="italic text-navy-400" />
            </h2>
            <Reveal className="mt-6 max-w-sm">
              <p className="text-[17.5px] leading-relaxed text-ink-soft">Não encontrou a sua dúvida? Mande uma mensagem no WhatsApp e a equipe responde.</p>
            </Reveal>
            <Reveal className="mt-8" delay={0.1}>
              <PrimaryCta location="duvidas" size="md" message={QUESTION_WA_MESSAGE}>
                Tirar uma dúvida
              </PrimaryCta>
            </Reveal>
          </div>
        </div>

        <ul className="border-t border-navy-500/20 lg:col-span-7">
          {FAQ.map((f, i) => {
            const on = open === i;
            const id = `faq-${i}`;
            return (
              <Reveal as="li" key={f.q} delay={i * 0.04} className="border-b border-navy-500/20">
                <h3>
                  <button
                    type="button"
                    id={`${id}-q`}
                    aria-expanded={on}
                    aria-controls={`${id}-a`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="group flex w-full items-center justify-between gap-5 py-6 text-left sm:py-7"
                  >
                    <span className={`font-display text-[1.3rem] leading-snug transition-colors duration-500 sm:text-[1.6rem] ${on ? "text-navy-500" : "text-ink group-hover:text-navy-500"}`}>{f.q}</span>
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-[transform,background-color,color,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        on ? "rotate-45 border-navy-500 bg-navy-500 text-white" : "border-navy-500/30 text-navy-500 group-hover:border-navy-500"
                      }`}
                    >
                      <Plus weight="regular" className="h-5 w-5" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`${id}-a`}
                      role="region"
                      aria-labelledby={`${id}-q`}
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE_SOFT }}
                    >
                      <p className="max-w-2xl pb-8 text-pretty text-[17px] leading-relaxed text-ink-soft lg:text-[18px]">{noBreakPhone(f.a)}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
