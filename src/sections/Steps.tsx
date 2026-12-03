import { STEPS, noBreakPhone } from "../data/site";
import { PhoneCta, PrimaryCta } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

/* Como agendar: é uma sequência de verdade, por isso a numeração. */
export function Steps() {
  return (
    <section id="agendar" className="border-y border-rule bg-paper py-16 sm:py-20 lg:py-24">
      <div className={SECTION_GRID}>
        <SectionHead title="Como agendar">
          <p>O agendamento é feito pelo WhatsApp ou por telefone.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3 lg:flex-col lg:items-start">
            <PrimaryCta location="como_agendar">Agendar exame</PrimaryCta>
            <PhoneCta location="como_agendar" />
          </div>
        </SectionHead>

        <ol className="lg:col-span-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-rule py-6 first:border-navy-500 last:border-b sm:grid-cols-[3.5rem_1fr]">
              <span aria-hidden className="nums text-[1.4rem] font-medium leading-tight text-navy-300">
                {i + 1}
              </span>
              <div>
                <h3 className="h3 text-navy-500">{s.title}</h3>
                <p className="mt-1.5 max-w-[36rem] text-pretty text-[0.98rem] text-ink-muted">{noBreakPhone(s.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
