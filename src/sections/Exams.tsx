import { Check } from "@phosphor-icons/react";
import { CLINIC, EXAMS } from "../data/site";
import { PhoneCta, PrimaryCta, TextLink } from "../components/cta";
import { SECTION_GRID, SectionHead } from "../components/ui";

/*
 * Exames em tabela: nome, o que é e se o convênio cobre. Tudo visível de uma vez, sem abre-e-fecha,
 * porque os textos são curtos e o público inclui gente que não vai sair clicando para descobrir.
 * As linhas entram em cascata com o fio se desenhando; no hover, o fundo corre da esquerda.
 */
/* Rosa mais escuro no nome do exame (texto menor que o título do topo): contraste 5,9:1. */
const TONE = { navy: "text-navy-500", red: "text-red-500", pink: "text-pink-600" } as const;

export function Exams() {
  const cols = "lg:grid lg:grid-cols-[minmax(0,15.5rem)_minmax(0,1fr)_7.5rem] lg:gap-x-8";
  return (
    <section id="exames" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className={SECTION_GRID}>
        <SectionHead title="Exames realizados">
          <p>Exames de imagem para adultos e crianças, sempre com hora marcada.</p>
          <div className="mt-7 hidden flex-col items-start gap-3 lg:flex">
            <PrimaryCta location="exames">Agendar exame</PrimaryCta>
            <PhoneCta location="exames" />
          </div>
        </SectionHead>

        <div className="lg:col-span-8">
          <div data-reveal className={`label hidden pb-2.5 text-ink-muted ${cols}`} aria-hidden>
            <span>Exame</span>
            <span>Sobre o exame</span>
            <span>Convênio</span>
          </div>
          <ul data-draw="strong" data-stagger>
            {EXAMS.map((e) => (
              <li key={e.id} data-draw="" className={`row-hover py-6 lg:items-start ${cols}`}>
                <h3 className={`h3 ${TONE[e.tone ?? "navy"]}`}>{e.name}</h3>
                <div className="mt-2 lg:mt-0">
                  {e.text.map((t) => (
                    <p key={t} className="text-pretty text-[0.98rem] text-ink-muted">
                      {t}
                    </p>
                  ))}
                  {e.more && (
                    <TextLink href={e.more.href} className="mt-1">
                      {e.more.label}
                    </TextLink>
                  )}
                </div>
                <p className="mt-2 text-[0.92rem] lg:mt-0.5">
                  {e.insured ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-navy-500">
                      <Check weight="bold" className="h-4 w-4" />
                      {CLINIC.insurance}
                    </span>
                  ) : (
                    <span className="hidden text-ink-muted lg:inline">Consulte</span>
                  )}
                </p>
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-4 text-[0.9rem] text-ink-muted">
            Para outras formas de atendimento e valores, fale com a equipe pelo WhatsApp ou por telefone.
          </p>

          <div data-reveal className="mt-8 flex flex-wrap items-center gap-3 lg:hidden">
            <PrimaryCta location="exames">Agendar exame</PrimaryCta>
            <PhoneCta location="exames" />
          </div>
        </div>
      </div>
    </section>
  );
}
