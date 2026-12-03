import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { List, Phone, WhatsappLogo, X } from "@phosphor-icons/react";
import { CLINIC, NAV_LINKS, assetUrl, pushEvent } from "../data/site";
import { lockScroll } from "../lib/smooth-scroll";
import { EASE_IN_OUT, EASE_SOFT } from "./motion";
import { PhoneLink, WhatsAppLink } from "./cta";
import { Logo } from "./brand";

/* ───────────── Abertura: o logo "entra em foco", como uma imagem sendo revelada, e a cortina sobe ───────────── */

function introAlreadyPlayed() {
  try {
    return sessionStorage.getItem("cavalcante-intro") === "1";
  } catch {
    return false;
  }
}

export function Preloader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (!show) return;
    lockScroll(true);
    const quick = introAlreadyPlayed();
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem("cavalcante-intro", "1");
      } catch {
        /* armazenamento bloqueado: a abertura completa toca de novo */
      }
      setShow(false);
      onDone();
    }, quick ? 350 : 1700);
    // Rede de segurança: se a animação de saída não terminar (aba em segundo plano, navegador travado),
    // a rolagem é liberada mesmo assim. O CSS (.cav-preloader) também some sozinho depois de 6 s.
    const safety = setTimeout(() => {
      if (document.querySelector(".cav-preloader")) lockScroll(false);
    }, 7000);
    return () => {
      clearTimeout(t);
      clearTimeout(safety);
    };
  }, [show, onDone]);

  return (
    <AnimatePresence onExitComplete={() => lockScroll(false)}>
      {show && (
        <motion.div
          className="cav-preloader fixed inset-0 z-[100] grid place-items-center bg-paper"
          initial={{ clipPath: "ellipse(160% 160% at 50% 0%)" }}
          exit={{ clipPath: "ellipse(160% 0% at 50% 0%)" }}
          transition={{ duration: 1.05, ease: EASE_IN_OUT }}
        >
          <div className="glow absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 [--glow-a:1] [--glow:255_255_255]" />
          <div className="relative flex flex-col items-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 1.06, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: EASE_SOFT }}
            >
              <Logo eager className="h-auto w-[240px] sm:w-[300px]" />
            </motion.div>
            <motion.span
              aria-hidden
              className="mt-7 block h-px w-40 origin-left bg-navy-500/40"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.25, ease: EASE_IN_OUT }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────── Barra de progresso fininha no topo ───────────── */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-navy-300 via-navy-500 to-red-500" />;
}

/* ───────────── Navegação ───────────── */

export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > prev && y > 560 && !open);
  });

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

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-2.5 pt-2.5 sm:px-5 sm:pt-3"
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ duration: 0.7, ease: EASE_SOFT }}
      >
        <nav
          className={`mx-auto flex h-[68px] max-w-[88rem] items-center justify-between gap-2 rounded-full border px-2 pl-4 transition-[background-color,box-shadow,border-color] duration-700 sm:h-[74px] sm:px-3 sm:pl-6 ${
            solid ? "border-navy-500/10 bg-white/90 shadow-soft backdrop-blur-md" : "border-transparent bg-white/0"
          }`}
          aria-label="Principal"
        >
          <a href="#topo" className="flex min-h-[44px] shrink-0 items-center rounded-xl" aria-label={`${CLINIC.name}: início`}>
            <Logo eager className="h-[38px] w-auto sm:h-[44px]" />
          </a>

          <ul className="hidden items-center xl:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group relative flex h-11 items-center whitespace-nowrap px-3.5 text-[14.5px] font-medium text-ink transition-colors duration-500 hover:text-navy-500">
                  {l.label}
                  <span className="absolute inset-x-3.5 bottom-2 h-px origin-left scale-x-0 bg-red-500 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <PhoneLink
              location="nav"
              aria-label={`Ligar para ${CLINIC.phoneDisplay}`}
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full border border-navy-500/20 bg-white/70 px-3 text-[14px] font-semibold text-navy-500 transition-colors duration-500 hover:bg-navy-500 hover:text-white md:px-4"
            >
              <Phone weight="fill" className="h-[18px] w-[18px]" />
              <span className="hidden md:inline xl:hidden min-[1440px]:inline">{CLINIC.phoneDisplay}</span>
            </PhoneLink>
            <WhatsAppLink
              location="nav"
              className="hidden h-11 items-center gap-2 rounded-full bg-navy-500 px-5 text-[14px] font-semibold text-white transition-colors duration-500 hover:bg-navy-700 md:inline-flex"
            >
              <WhatsappLogo weight="fill" className="h-[18px] w-[18px]" /> Agendar exame
            </WhatsAppLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-navy-500/20 bg-white/70 text-navy-500 xl:hidden"
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
            >
              <List weight="bold" className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-dark fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-navy-600 px-5 pb-8 pt-4 text-white"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 44px)" }}
            transition={{ duration: 0.85, ease: EASE_IN_OUT }}
            data-lenis-prevent
          >
            <div className="relative flex items-center justify-between gap-3">
              <Logo tone="dark" className="h-[40px] w-auto" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 text-white"
                aria-label="Fechar menu"
                autoFocus
              >
                <X weight="bold" className="h-5 w-5" />
              </button>
            </div>
            <ul className="relative mt-8 flex flex-col">
              {NAV_LINKS.map((l, i) => (
                <li key={l.href} className="overflow-hidden border-b border-white/15">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display flex min-h-[62px] items-center text-[1.85rem] leading-tight tracking-tight"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: EASE_SOFT, delay: 0.25 + i * 0.06 }}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div className="relative mt-auto grid gap-3 pt-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7, ease: EASE_SOFT }}>
              <WhatsAppLink location="menu_mobile" className="flex h-14 items-center justify-center gap-2 rounded-full bg-white font-semibold text-navy-600">
                <WhatsappLogo weight="fill" className="h-5 w-5" /> Agendar pelo WhatsApp
              </WhatsAppLink>
              <PhoneLink location="menu_mobile" className="flex h-14 items-center justify-center gap-2 rounded-full border border-white/40 font-semibold text-white">
                <Phone weight="fill" className="h-5 w-5" /> Ligar {CLINIC.phoneDisplay}
              </PhoneLink>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ───────────── Contato sempre à mão: barra no celular (WhatsApp + ligar) e botão redondo no desktop ───────────── */

export function FloatingContact() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 760));

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            key="bar"
            className="wa-bar fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-navy-500/10 bg-white/90 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl transition-[bottom] duration-500 md:hidden"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.6, ease: EASE_SOFT }}
          >
            <WhatsAppLink location="barra_mobile" className="flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-navy-500 text-[15px] font-semibold text-white">
              <WhatsappLogo weight="fill" className="h-5 w-5 shrink-0" /> Agendar exame
            </WhatsAppLink>
            <PhoneLink
              location="barra_mobile"
              aria-label={`Ligar para ${CLINIC.phoneDisplay}`}
              className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-navy-500/30 px-5 text-[15px] font-semibold text-navy-500"
            >
              <Phone weight="fill" className="h-[18px] w-[18px]" /> Ligar
            </PhoneLink>
          </motion.div>

          <motion.div
            key="fab"
            className="fixed bottom-6 right-6 z-40 hidden md:block"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE_SOFT }}
          >
            <WhatsAppLink
              location="botao_flutuante"
              className="group relative flex h-14 items-center overflow-hidden rounded-full bg-navy-500 pl-[17px] pr-[17px] text-white shadow-navy ring-1 ring-white/40 transition-[padding,background-color] duration-500 hover:bg-navy-700 hover:pr-6"
              aria-label="Agendar exame pelo WhatsApp"
            >
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-navy-300" />
              <WhatsappLogo weight="fill" className="relative h-[22px] w-[22px]" />
              <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-semibold transition-[max-width,margin] duration-500 group-hover:ml-2 group-hover:max-w-[180px]">
                Agendar exame
              </span>
            </WhatsAppLink>
          </motion.div>
        </>
      )}
    </AnimatePresence>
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
    const update = () => root.style.setProperty("--cookie-h", `${(ref.current?.offsetHeight ?? 0) + 8}px`);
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          role="region"
          aria-label="Aviso de cookies"
          className="fixed inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-[45] flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[1.4rem] border border-navy-500/15 bg-white/95 px-4 py-2.5 text-[13px] text-ink shadow-card backdrop-blur-xl md:inset-x-0 md:bottom-5 md:mx-auto md:w-max md:max-w-[calc(100vw-12rem)] md:flex-nowrap md:rounded-full md:py-1.5 md:pl-6 md:pr-1.5"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_SOFT }}
        >
          <p className="min-w-0 flex-1 leading-snug text-ink-soft md:flex-none">
            Cookies só com a sua permissão.{" "}
            <a href={assetUrl("politica-de-privacidade.html")} className="inline-flex min-h-[44px] items-center font-semibold text-navy-500 underline underline-offset-4 md:min-h-0">
              Saiba mais
            </a>
          </p>
          <div className="flex gap-1.5">
            <button type="button" onClick={() => choose(false)} className="h-11 rounded-full px-4 text-[13px] font-semibold text-navy-500 transition-colors hover:bg-navy-500/10">
              Recusar
            </button>
            <button type="button" onClick={() => choose(true)} className="h-11 rounded-full bg-navy-500 px-5 text-[13px] font-semibold text-white transition-colors hover:bg-navy-700">
              Aceitar
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
