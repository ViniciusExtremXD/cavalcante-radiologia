import { STEPS, noBreakPhone } from "../data/site";
import { CurveTop, Kicker, Reveal, SplitWords } from "../components/motion";
import { PhoneCta, PrimaryCta } from "../components/cta";

/* Como agendar: é uma sequência de verdade, por isso a numeração. */
export function Steps() {
  return (
    <section id="agendar" className="relative bg-paper-200 pb-28 pt-14 sm:pb-40 lg:pb-48 sm:pt-20">
      <CurveTop fill="#E9EEF6" />
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Kicker>Como agendar</Kicker>
            <h2 className="font-display display-lg mt-6 text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.02] tracking-tightest text-navy-500">
              <SplitWords text="Três passos" className="block" />
              <SplitWords text="*até o exame*" delay={0.12} className="block" accentClassName="italic text-navy-400" />
            </h2>
          </div>
          <Reveal className="flex flex-wrap items-center gap-3">
            <PrimaryCta location="como_agendar">Agendar exame</PrimaryCta>
            <PhoneCta location="como_agendar" />
          </Reveal>
        </div>

        <ol className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1} className="relative rounded-[1.8rem] bg-white p-7 shadow-soft sm:p-9">
              <span aria-hidden className="font-display block text-[3.6rem] leading-none text-navy-200">
                {i + 1}
              </span>
              <h3 className="font-display mt-5 text-[1.55rem] leading-tight text-navy-500 sm:text-[1.8rem]">{s.title}</h3>
              <p className="mt-3 text-pretty text-[16.5px] leading-relaxed text-ink-soft lg:text-[17.5px]">{noBreakPhone(s.text)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
