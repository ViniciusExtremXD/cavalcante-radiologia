import { BUSINESS_WA_MESSAGE, CLINIC, INSURED_EXAMS } from "../data/site";
import { CurveTop, Kicker, Reveal, SplitWords } from "../components/motion";
import { PrimaryCta } from "../components/cta";

/*
 * Convênio (flyer "Agora em Cotia, mais uma clínica está atendendo o convênio Saúde Caixa") e empresas
 * (flyer de serviços: "Raio-X para Saúde Ocupacional, inclusive laudo OIT").
 * O rosa dos três exames é o mesmo do flyer do convênio. Só o nome do convênio em texto: o logo é marca de terceiro.
 */
export function Coverage() {
  return (
    <section id="convenio" className="relative bg-paper pb-28 pt-14 sm:pb-40 lg:pb-48 sm:pt-20">
      <CurveTop fill="#F5F7FB" />
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <Kicker>Convênio e empresas</Kicker>
        <h2 className="font-display display-lg mt-6 max-w-[50rem] text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.02] tracking-tightest text-navy-500">
          <SplitWords text="Pelo convênio" className="block" />
          <SplitWords text="ou *pela sua empresa*" delay={0.12} className="block" accentClassName="italic text-navy-400" />
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal className="flex flex-col rounded-[2rem] bg-white p-7 shadow-card sm:p-10">
            <p className="caps text-navy-400">Convênio</p>
            <h3 className="font-display mt-4 text-[1.9rem] leading-[1.08] text-navy-500 sm:text-[2.5rem]">Atendemos o convênio {CLINIC.insurance}</h3>
            <p className="mt-4 max-w-[32rem] text-pretty text-[17px] leading-relaxed text-ink-soft lg:text-[18px]">
              Quem tem {CLINIC.insurance} já pode fazer estes exames aqui, em Cotia:
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {INSURED_EXAMS.map((e) => (
                <li key={e} className="inline-flex min-h-[44px] items-center rounded-full bg-pink-200 px-5 text-[15.5px] font-semibold text-navy-500">
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15.5px] leading-relaxed text-ink-soft">Para outras formas de atendimento e valores, fale com a nossa equipe.</p>
            <div className="mt-auto pt-8">
              <PrimaryCta location="convenio" size="md">
                Agendar exame
              </PrimaryCta>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="on-dark flex flex-col rounded-[2rem] bg-navy-500 p-7 text-white shadow-lift sm:p-10">
            <p className="caps text-navy-200">Para empresas</p>
            <h3 className="font-display mt-4 text-[1.9rem] leading-[1.08] text-white sm:text-[2.5rem]">Raio-X para saúde ocupacional</h3>
            <p className="mt-4 max-w-[32rem] text-pretty text-[17px] leading-relaxed text-navy-100 lg:text-[18px]">
              Fazemos o raio-X dos exames ocupacionais dos seus colaboradores, inclusive com laudo OIT. Combine o atendimento direto com a nossa equipe.
            </p>
            <div className="mt-auto pt-8">
              <PrimaryCta location="empresas" size="md" tone="white" message={BUSINESS_WA_MESSAGE}>
                Falar com a equipe
              </PrimaryCta>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
