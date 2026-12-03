import { useEffect, useRef, useState } from "react";
import { Clock, List, MapPin, Phone, WhatsappLogo, X } from "@phosphor-icons/react";
import { CLINIC, NAV_LINKS, WEEK, assetUrl, clinicStatus, pushEvent } from "../data/site";
import { useClinicNow } from "../lib/today";
import { MapsLink, PhoneLink, WhatsAppLink } from "./cta";
import { Logo } from "./brand";
import { CONTAINER } from "./ui";

function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/* ───────────── Faixa de serviço (endereço, horário de hoje, telefone) e cabeçalho ───────────── */

export function Header() {
  const [open, setOpen] = useState(false);
  const now = useClinicNow();

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const today = now ? WEEK[now.day] : null;

  return (
    <>
      <div className="on-dark hidden bg-navy-600 text-[0.84rem] text-white md:block">
        <div className={`${CONTAINER} flex min-h-[40px] items-center justify-between gap-6`}>
          <MapsLink location="faixa_topo" className="inline-flex items-center gap-2 hover:underline hover:underline-offset-4">
            <MapPin weight="fill" className="h-4 w-4 text-navy-200" />
            {CLINIC.address.street}, Centro, {CLINIC.address.city}
          </MapsLink>
          <div className="flex items-center gap-7">
            <span className="nums inline-flex items-center gap-2">
              <Clock weight="fill" className="h-4 w-4 text-navy-200" />
              {today ? (today.slots.length ? `Hoje, ${today.label}: ${today.slots.join(" e ")}` : "Hoje, domingo: sem atendimento") : "Seg. a sex.: 08h às 12h e 14h às 16h"}
            </span>
            <PhoneLink location="faixa_topo" className="nums inline-flex items-center gap-2 font-medium hover:underline hover:underline-offset-4">
              <Phone weight="fill" className="h-4 w-4 text-navy-200" />
              {CLINIC.phoneDisplay}
            </PhoneLink>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-rule bg-white">
        <nav className={`${CONTAINER} flex h-16 items-center justify-between gap-4`} aria-label="Principal">
          <a href="#topo" className="flex min-h-[44px] shrink-0 items-center" aria-label={`${CLINIC.name}: início`}>
            <Logo eager className="h-[36px] w-auto sm:h-[40px]" />
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="flex h-11 items-center whitespace-nowrap rounded-[4px] px-3 text-[0.9rem] text-ink transition-colors hover:bg-paper hover:text-navy-500">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <PhoneLink
              location="nav"
              aria-label={`Ligar para ${CLINIC.phoneDisplay}`}
              className="grid h-11 w-11 place-items-center rounded-[6px] border border-navy-500/30 text-navy-500 md:hidden"
            >
              <Phone weight="fill" className="h-[18px] w-[18px]" />
            </PhoneLink>
            <WhatsAppLink location="nav" className="btn hidden !min-h-[2.75rem] bg-navy-500 !text-[0.92rem] text-white hover:bg-navy-700 md:inline-flex">
              <WhatsappLogo weight="fill" className="h-[18px] w-[18px]" /> Agendar exame
            </WhatsAppLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-[6px] border border-navy-500/30 text-navy-500 xl:hidden"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="menu-mobile"
            >
              {open ? <X weight="bold" className="h-5 w-5" /> : <List weight="bold" className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div id="menu-mobile" className="absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-t border-rule bg-white xl:hidden">
            <ul className={`${CONTAINER} w-full`}>
              {NAV_LINKS.map((l) => (
                <li key={l.href} className="border-b border-rule">
                  <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-[58px] items-center text-[1.15rem] font-medium text-navy-500">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className={`${CONTAINER} mt-auto grid w-full gap-3 pb-8 pt-8`}>
              <p className="nums text-[0.95rem] text-ink-muted">
                {CLINIC.address.street}, Centro, {CLINIC.address.city}
                <br />
                Seg. a sex.: 08h às 12h e 14h às 16h. Sáb.: 08h às 11h
              </p>
              <WhatsAppLink location="menu_mobile" onClick={() => setOpen(false)} className="btn bg-navy-500 text-white">
                <WhatsappLogo weight="fill" className="h-5 w-5" /> Agendar pelo WhatsApp
              </WhatsAppLink>
              <PhoneLink location="menu_mobile" onClick={() => setOpen(false)} className="btn nums border border-navy-500/40 text-navy-500">
                <Phone weight="fill" className="h-[18px] w-[18px]" /> Ligar {CLINIC.phoneDisplay}
              </PhoneLink>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

/* Situação do atendimento agora, com um ponto colorido. Só aparece no navegador (depende da hora). */
export function StatusLine({ className }: { className?: string }) {
  const now = useClinicNow();
  if (!now) return null;
  const s = clinicStatus(now);
  return (
    <span className={`nums inline-flex items-center gap-2 ${className ?? ""}`}>
      <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${s.open ? "bg-[#1E8E4E]" : "bg-red-500"}`} />
      {s.text}
    </span>
  );
}

/* ───────────── Contato sempre à mão no celular: WhatsApp e ligar ───────────── */

export function MobileBar() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`wa-bar fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-rule bg-white px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 transition-[transform,bottom] duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <WhatsAppLink location="barra_mobile" tabIndex={visible ? 0 : -1} className="btn min-w-0 flex-1 bg-navy-500 text-white">
        <WhatsappLogo weight="fill" className="h-5 w-5 shrink-0" /> Agendar exame
      </WhatsAppLink>
      <PhoneLink location="barra_mobile" tabIndex={visible ? 0 : -1} aria-label={`Ligar para ${CLINIC.phoneDisplay}`} className="btn shrink-0 border border-navy-500/40 text-navy-500">
        <Phone weight="fill" className="h-[18px] w-[18px]" /> Ligar
      </PhoneLink>
    </div>
  );
}

/* ───────────── Cookies (LGPD) com Consent Mode v2: barra compacta, sem cobrir o conteúdo ───────────── */

const CONSENT_KEY = "cavalcante-consent";

function applyConsent(granted: boolean) {
  const v = granted ? "granted" : "denied";
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v, personalization_storage: v });
  pushEvent("consent_update", { consent_state: v });
}

export function CookieNotice() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seen: string | null = null;
    try {
      seen = localStorage.getItem(CONSENT_KEY);
    } catch {
      seen = null;
    }
    if (seen) return;
    const timer = window.setTimeout(() => setOpen(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener("cavalcante:cookies", reopen);
    return () => window.removeEventListener("cavalcante:cookies", reopen);
  }, []);

  // No celular, a barra de contato sobe enquanto o aviso estiver aberto (ver styles.css, .wa-bar).
  useEffect(() => {
    const root = document.documentElement;
    if (!open) {
      delete root.dataset.cookie;
      return;
    }
    root.dataset.cookie = "open";
    const update = () => root.style.setProperty("--cookie-h", `${ref.current?.offsetHeight ?? 0}px`);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [open]);

  const choose = (granted: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
    } catch {
      /* modo privado: só fecha */
    }
    applyConsent(granted);
    setOpen(false);
  };

  if (!open) return null;
  return (
    <div ref={ref} role="region" aria-label="Aviso de cookies" className="fixed inset-x-0 bottom-0 z-[45] border-t border-rule bg-white">
      <div className={`${CONTAINER} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 text-[0.88rem]`}>
        <p className="min-w-0 flex-1 leading-snug text-ink-muted">
          Este site só usa cookies de medição com a sua permissão.{" "}
          <a href={assetUrl("politica-de-privacidade.html")} className="font-medium text-navy-500 underline underline-offset-4">
            Política de privacidade
          </a>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => choose(false)} className="btn !min-h-[2.75rem] border border-navy-500/40 !text-[0.9rem] text-navy-500 hover:bg-navy-50">
            Recusar
          </button>
          <button type="button" onClick={() => choose(true)} className="btn !min-h-[2.75rem] bg-navy-500 !text-[0.9rem] text-white hover:bg-navy-700">
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
