import { Check } from "@phosphor-icons/react";
import { BUSINESS_WA_MESSAGE, CLINIC, INSURED_EXAMS } from "../data/site";
import { PrimaryCta } from "../components/cta";
import { CONTAINER } from "../components/ui";

/*
 * Convênio (flyer "Agora em Cotia, mais uma clínica está atendendo o convênio Saúde Caixa") e empresas
 * (flyer de serviços: "Raio-X para Saúde Ocupacional, inclusive laudo OIT").
 * Só o nome do convênio em texto: o logo é marca de terceiro.
 */
export function Coverage() {
  return (
    <section id="convenio" className="border-b border-rule bg-paper py-16 sm:py-20 lg:py-28">
      <div className={`${CONTAINER} grid gap-y-12 lg:grid-cols-2 lg:gap-x-0`}>
        <div className="lg:pr-14">
          <h2 data-reveal="lines" className="h2 text-balance text-navy-500">
            Atendemos o convênio {CLINIC.insurance}
          </h2>
          <p data-reveal className="mt-4 max-w-[30rem] text-pretty text-ink-muted">
            Quem tem {CLINIC.insurance} pode fazer estes exames aqui, em Cotia:
          </p>
          <ul data-draw="top" data-stagger className="mt-5 max-w-[30rem]">
            {INSURED_EXAMS.map((e) => (
              <li key={e} data-draw="" className="flex items-center gap-3 py-3 font-medium text-navy-500">
                <Check weight="bold" className="h-4 w-4 shrink-0" />
                {e}
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-4 max-w-[30rem] text-[0.92rem] text-ink-muted">
            Para outras formas de atendimento e valores, fale com a nossa equipe.
          </p>
          <div data-reveal className="mt-7">
            <PrimaryCta location="convenio">Agendar exame</PrimaryCta>
          </div>
        </div>

        <div className="border-t border-rule pt-12 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
          <h2 data-reveal="lines" className="h2 text-balance text-navy-500">
            Raio-X ocupacional para empresas
          </h2>
          <p data-reveal className="mt-4 max-w-[30rem] text-pretty text-ink-muted">
            Fazemos o raio-X dos exames ocupacionais dos seus colaboradores, inclusive com laudo OIT. O atendimento é combinado direto com a nossa equipe.
          </p>
          <div data-reveal className="mt-7">
            <PrimaryCta location="empresas" message={BUSINESS_WA_MESSAGE}>
              Falar com a equipe
            </PrimaryCta>
          </div>
        </div>
      </div>
    </section>
  );
}
