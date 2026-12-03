import { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { FAQ, QUESTION_WA_MESSAGE, noBreakPhone } from "../data/site";
import { PrimaryCta } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

/* Sem evento de medição ao abrir uma pergunta: o texto das perguntas fala de exames (dado de saúde). */
export function Faq() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section id="duvidas" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className={SECTION_GRID}>
        <SectionHead title="Dúvidas frequentes">
          <p>Não encontrou a sua dúvida? Mande uma mensagem e a equipe responde.</p>
          <PrimaryCta location="duvidas" message={QUESTION_WA_MESSAGE} className="mt-7">
            Tirar uma dúvida
          </PrimaryCta>
        </SectionHead>

        <ul className="border-t border-navy-500 lg:col-span-8">
          {FAQ.map((f, i) => {
            const on = open === i;
            const id = `faq-${i}`;
            return (
              <li key={f.q} className="border-b border-rule">
                <h3>
                  <button
                    type="button"
                    id={`${id}-q`}
                    aria-expanded={on}
                    aria-controls={`${id}-a`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-5 py-4 text-left text-[1.06rem] font-medium leading-snug text-navy-500 hover:text-navy-400"
                  >
                    {f.q}
                    {on ? <Minus weight="bold" className="h-4 w-4 shrink-0" /> : <Plus weight="bold" className="h-4 w-4 shrink-0" />}
                  </button>
                </h3>
                <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className="collapse-row" data-open={on} aria-hidden={!on}>
                  <div>
                    <p className="max-w-[40rem] pb-6 text-pretty text-[0.98rem] text-ink-muted">{noBreakPhone(f.a)}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
