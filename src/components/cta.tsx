import React from "react";
import { ArrowUpRight, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { CLINIC, buildWhatsAppUrl, trackLead } from "../data/site";
import { Magnetic } from "./motion";

/*
 * Todo CTA de contato é um <a href> de verdade (wa.me, tel:, Google Maps, mailto:), para que gatilhos
 * de clique em link do GTM funcionem. Cada clique também vai ao dataLayer por trackLead(),
 * só com o canal e o lugar do site (nunca o nome de um exame).
 */

type AnchorProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export function WhatsAppLink({ message, location, children, onClick, ...rest }: AnchorProps & { location: string; message?: string }) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-lead-channel="whatsapp"
      data-lead-location={location}
      onClick={(e) => {
        // Recalcula na hora do clique para incluir a origem do anúncio (utm) que só existe no navegador.
        e.currentTarget.href = buildWhatsAppUrl(message);
        trackLead("whatsapp", location);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function PhoneLink({ location, children, onClick, ...rest }: AnchorProps & { location: string }) {
  return (
    <a
      href={CLINIC.phoneTel}
      data-lead-channel="phone"
      data-lead-location={location}
      onClick={(e) => {
        trackLead("phone", location);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function MapsLink({ location, children, onClick, ...rest }: AnchorProps & { location: string }) {
  return (
    <a
      href={CLINIC.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-lead-channel="maps"
      data-lead-location={location}
      onClick={(e) => {
        trackLead("maps", location);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function EmailLink({ location, children, onClick, ...rest }: AnchorProps & { location: string }) {
  return (
    <a
      href={`mailto:${CLINIC.email}`}
      data-lead-channel="email"
      data-lead-location={location}
      onClick={(e) => {
        trackLead("email", location);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function InstagramLink({ location, children, onClick, ...rest }: AnchorProps & { location: string }) {
  return (
    <a
      href={`https://www.instagram.com/${CLINIC.instagramHandle}/`}
      target="_blank"
      rel="noopener noreferrer"
      data-lead-channel="instagram"
      data-lead-location={location}
      onClick={(e) => {
        trackLead("instagram", location);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

/* Botão principal: o preenchimento sobe de baixo, devagar, e o ícone troca pela seta. */
export function PrimaryCta({
  message,
  location,
  children,
  size = "lg",
  tone = "navy",
  className,
}: {
  location: string;
  message?: string;
  children: React.ReactNode;
  size?: "md" | "lg";
  tone?: "navy" | "white";
  className?: string;
}) {
  const pad = size === "lg" ? "h-14 pl-7 pr-2 text-[15.5px]" : "h-12 pl-6 pr-1.5 text-[14.5px]";
  const dot = size === "lg" ? "h-10 w-10" : "h-9 w-9";
  const colors = {
    navy: { base: "bg-navy-500 text-white shadow-navy", sweep: "bg-navy-700", dot: "bg-white text-navy-500" },
    white: { base: "bg-white text-navy-600 shadow-lift", sweep: "bg-navy-50", dot: "bg-navy-500 text-white" },
  }[tone];
  return (
    <Magnetic>
      <WhatsAppLink
        message={message}
        location={location}
        className={`group relative inline-flex items-center gap-4 overflow-hidden whitespace-nowrap rounded-full font-semibold ${colors.base} ${pad} ${className ?? ""}`}
      >
        <span className={`absolute inset-x-0 bottom-0 h-full origin-bottom scale-y-0 rounded-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 ${colors.sweep}`} />
        <span className="relative">{children}</span>
        <span className={`relative grid place-items-center overflow-hidden rounded-full ${colors.dot} ${dot}`}>
          <WhatsappLogo weight="fill" className="h-[19px] w-[19px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-7" />
          <ArrowUpRight weight="bold" className="absolute h-4 w-4 translate-y-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
        </span>
      </WhatsAppLink>
    </Magnetic>
  );
}

/* Botão de ligação: contorno, com o número escrito (muita gente prefere ligar para marcar exame). */
export function PhoneCta({ location, tone = "navy", size = "lg", className }: { location: string; tone?: "navy" | "white"; size?: "md" | "lg"; className?: string }) {
  const colors = {
    navy: "border-navy-500/30 text-navy-500 hover:border-navy-500 hover:bg-navy-500 hover:text-white",
    white: "border-white/40 text-white hover:border-white hover:bg-white hover:text-navy-600",
  }[tone];
  const pad = size === "lg" ? "h-14 px-6 text-[15.5px]" : "h-12 px-5 text-[14.5px]";
  return (
    <PhoneLink
      location={location}
      className={`inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border font-semibold transition-colors duration-500 ${colors} ${pad} ${className ?? ""}`}
      aria-label={`Ligar para ${CLINIC.phoneDisplay}`}
    >
      <Phone weight="fill" className="h-[18px] w-[18px]" />
      {CLINIC.phoneDisplay}
    </PhoneLink>
  );
}

/* Link de texto com fio fino que se desfaz e refaz no hover. */
export function TextLink({ href, children, className, tone = "navy" }: { href: string; children: React.ReactNode; className?: string; tone?: "navy" | "white" }) {
  const color = { navy: "text-navy-500", white: "text-white" }[tone];
  return (
    <a href={href} className={`group inline-flex min-h-[44px] items-center gap-2.5 text-[15px] font-semibold ${color} ${className ?? ""}`}>
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-right bg-current opacity-50 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-left group-hover:scale-x-0" />
      </span>
      <ArrowUpRight weight="bold" className="h-3.5 w-3.5 rotate-45 transition-transform duration-500 group-hover:translate-y-0.5" />
    </a>
  );
}
