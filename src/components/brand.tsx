import { CLINIC, assetUrl } from "../data/site";

/*
 * Logo oficial, vetorizado a partir do arquivo embutido no folder da clínica (public/logo-cavalcante*.svg).
 * Nunca redesenhado: sempre o arquivo. "dark" = letras brancas, para os blocos azul-escuros.
 */
export function Logo({ tone = "light", className, eager = false }: { tone?: "light" | "dark"; className?: string; eager?: boolean }) {
  return (
    <img
      src={assetUrl(tone === "dark" ? "logo-cavalcante-claro.svg" : "logo-cavalcante.svg")}
      alt={CLINIC.name}
      width={834}
      height={225}
      decoding="async"
      loading={eager ? "eager" : undefined}
      draggable={false}
      className={className}
    />
  );
}
