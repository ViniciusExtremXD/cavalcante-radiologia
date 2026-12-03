import React from "react";
import { photo, type Photo } from "../data/site";

/* Foto da clínica: retângulo de cantos discretos, sem moldura, sombra ou efeito. */
export function Picture({
  name,
  alt,
  sizes,
  className,
  position,
  eager = false,
}: {
  name: Photo;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
  eager?: boolean;
}) {
  const p = photo(name);
  return (
    <img
      src={p.src}
      srcSet={p.srcSet}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchpriority: "high" } : {})}
      style={position ? { objectPosition: position } : undefined}
      className={`rounded-[4px] bg-paper-200 object-cover ${className ?? ""}`}
    />
  );
}

/*
 * Cabeçalho de seção: título à esquerda e, quando existe, um texto curto ao lado.
 * A mesma régua (4 colunas de título, 8 de conteúdo) organiza o site inteiro.
 */
export function SectionHead({ title, children, tone = "light" }: { title: string; children?: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <div className="lg:col-span-4">
      <div className="lg:sticky lg:top-24">
      <h2 className={`h2 text-balance ${tone === "dark" ? "text-white" : "text-navy-500"}`}>{title}</h2>
      {children && <div className={`mt-4 max-w-[26rem] text-pretty ${tone === "dark" ? "text-navy-100" : "text-ink-muted"}`}>{children}</div>}
      </div>
    </div>
  );
}

export const CONTAINER = "mx-auto max-w-page px-5 sm:px-8";
export const SECTION_GRID = `${CONTAINER} grid gap-y-10 lg:grid-cols-12 lg:gap-x-12`;
