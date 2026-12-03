import { CLINIC, assetUrl } from "../data/site";

/*
 * Logo oficial, vetorizado a partir do arquivo embutido no folder da clínica (public/logo-cavalcante*.svg).
 * Nunca redesenhado: sempre o arquivo. "claro" = letras brancas, para os blocos azul-escuros.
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

/*
 * Trifólio (símbolo internacional de radiação, o mesmo do logo), desenhado em geometria pura para
 * os usos decorativos: separador da faixa, marca-d'água, abertura. Três pás de 60° e o ponto central.
 */
const TREFOIL = (() => {
  const c = 50;
  const R = 48;
  const r = 11.5;
  const pt = (radius: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(c + radius * Math.cos(a)).toFixed(2)} ${(c + radius * Math.sin(a)).toFixed(2)}`;
  };
  // Pás apontando para cima-esquerda, cima-direita e para baixo (ângulos no sentido horário, y para baixo).
  return [-150, -30, 90]
    .map((mid) => {
      const a0 = mid - 30;
      const a1 = mid + 30;
      return `M${pt(r, a0)}L${pt(R, a0)}A${R} ${R} 0 0 1 ${pt(R, a1)}L${pt(r, a1)}A${r} ${r} 0 0 0 ${pt(r, a0)}Z`;
    })
    .join("");
})();

export function Trefoil({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden fill="currentColor">
      <path d={TREFOIL} />
      <circle cx="50" cy="50" r="6.6" />
    </svg>
  );
}
