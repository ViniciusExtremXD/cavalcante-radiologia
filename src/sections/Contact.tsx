import { CLINIC, assetUrl } from "../data/site";
import { useClinicNow } from "../lib/today";
import { EmailLink, InstagramLink, MapsLink, PhoneCta, PhoneLink, PrimaryCta, WhatsAppLink } from "../components/cta";
import { StatusLine } from "../components/chrome";
import { CONTAINER } from "../components/ui";

const HOURS = [
  { days: "Seg. a sex.", time: "08h às 12h e 14h às 16h" },
  { days: "Sábado", time: "08h às 11h" },
  { days: "Domingo", time: "Sem atendimento" },
];

/* Endereço, horário e todos os canais, numa ficha: rótulo à esquerda, valor à direita. */
export function Contact() {
  const now = useClinicNow();
  // Linha de "hoje" na tabela: segunda a sexta (1 a 5), sábado (6) ou domingo (0).
  const todayRow = now === null ? -1 : now.day === 0 ? 2 : now.day === 6 ? 1 : 0;
  const row = "grid gap-x-6 gap-y-0.5 py-3.5 sm:grid-cols-[9.5rem_1fr]";
  const link = "font-medium text-navy-500 underline decoration-navy-500/30 underline-offset-4 hover:decoration-navy-500";

  return (
    <section id="contato" className="border-t border-rule bg-paper py-16 sm:py-20 lg:py-24">
      <div className={`${CONTAINER} grid gap-y-10 lg:grid-cols-12 lg:gap-x-12`}>
        <div className="lg:col-span-5">
          <h2 data-reveal="lines" className="h2 text-balance text-navy-500">
            Endereço, horário e contato
          </h2>
          <p data-reveal className="mt-4 max-w-[27rem] text-pretty text-ink-muted">Os exames são feitos com hora marcada. Chame no WhatsApp ou ligue: o número é o mesmo.</p>
          <div data-reveal className="mt-7 flex flex-wrap items-center gap-3">
            <PrimaryCta location="contato">Agendar pelo WhatsApp</PrimaryCta>
            <PhoneCta location="contato" />
          </div>

          <h3 data-reveal className="label mt-10 text-ink-muted">
            Horário de atendimento
          </h3>
          <table className="nums mt-2.5 w-full border-t border-navy-500 text-left">
            <tbody data-stagger>
              {HOURS.map((h, i) => (
                <tr key={h.days} className="border-b border-rule">
                  <th scope="row" className={`whitespace-nowrap py-3 pr-4 align-baseline ${todayRow === i ? "font-semibold text-navy-500" : "font-normal text-ink"}`}>
                    {h.days}
                    {todayRow === i && <span className="label ml-2 text-red-500">hoje</span>}
                  </th>
                  <td className={`py-3 text-right align-baseline ${todayRow === i ? "font-semibold text-navy-500" : "text-ink"}`}>{h.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <StatusLine className="mt-3 text-[0.9rem] text-ink-muted" />
          <p className="mt-1 text-[0.9rem] text-ink-muted">É necessário agendar com antecedência.</p>

          <h3 data-reveal className="label mt-10 text-ink-muted">
            Canais
          </h3>
          <dl data-draw="strong" data-stagger className="mt-2.5">
            <div data-draw="" className={row}>
              <dt className="text-ink-muted">Endereço</dt>
              <dd>
                <MapsLink location="contato" className={link}>
                  {CLINIC.address.street}
                </MapsLink>
                <span className="nums block text-[0.92rem] text-ink-muted">
                  {CLINIC.address.district}, {CLINIC.address.city}, CEP {CLINIC.address.cep}
                </span>
              </dd>
            </div>
            <div data-draw="" className={row}>
              <dt className="text-ink-muted">WhatsApp</dt>
              <dd>
                <WhatsAppLink location="contato_lista" className={`${link} nums`}>
                  {CLINIC.phoneDisplay}
                </WhatsAppLink>
              </dd>
            </div>
            <div data-draw="" className={row}>
              <dt className="text-ink-muted">Telefone</dt>
              <dd>
                <PhoneLink location="contato_lista" className={`${link} nums`}>
                  {CLINIC.phoneDisplay}
                </PhoneLink>
              </dd>
            </div>
            <div data-draw="" className={row}>
              <dt className="text-ink-muted">E-mail</dt>
              <dd>
                <EmailLink location="contato" className={`${link} break-all`}>
                  {CLINIC.email}
                </EmailLink>
              </dd>
            </div>
            {CLINIC.instagramHandle && (
              <div data-draw="" className={row}>
                <dt className="text-ink-muted">Instagram</dt>
                <dd>
                  <InstagramLink location="contato" className={`${link} break-all`}>
                    @{CLINIC.instagramHandle}
                  </InstagramLink>
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="flex flex-col lg:col-span-7">
          <div data-scan="" className="relative h-[340px] overflow-hidden rounded-[4px] border border-rule bg-paper-200 sm:h-[460px] lg:h-auto lg:min-h-[460px] lg:flex-1">
            <iframe
              title={`Mapa: ${CLINIC.name}, ${CLINIC.address.oneLine}`}
              src={CLINIC.mapsEmbed}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div data-reveal className="mt-5 flex items-center gap-4">
            <img
              src={assetUrl("images/placa-fachada-478.webp")}
              alt="Placa da fachada: Cavalcante, Raio X Digital, adulto e infantil"
              width={478}
              height={478}
              loading="lazy"
              decoding="async"
              className="h-[72px] w-[72px] shrink-0 rounded-[4px] object-cover"
            />
            <p className="text-[0.95rem] leading-snug text-ink-muted">
              <strong className="block font-medium text-navy-500">Procure pela placa da Cavalcante.</strong>
              Ela fica na fachada da clínica, no número 84.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
