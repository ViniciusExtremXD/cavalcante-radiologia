import { photo, type Photo } from "../data/site";
import { CONTAINER } from "./ui";

/*
 * Cena da varredura (src/lib/motion.ts, xray()): a foto aparece como radiografia e, presa à rolagem,
 * a linha do scanner desce revelando a foto. Usada na densitometria e nos panorâmicos; a mamografia
 * entra aqui quando chegar a foto do equipamento.
 */
export function XrayScene({ name, alt, title, position = "50% 50%" }: { name: Photo; alt: string; title: string; position?: string }) {
  const p = photo(name);
  const img = { src: p.src, srcSet: p.srcSet, sizes: "100vw", width: p.width, height: p.height, loading: "lazy" as const, decoding: "async" as const };
  return (
    <div>
      <div data-xray className="relative h-[100svh] min-h-[560px] overflow-hidden bg-navy-700">
        <img data-xray-base {...img} alt={alt} style={{ objectPosition: position }} className="absolute inset-0 h-full w-full object-cover" />
        {/* A mesma foto em radiografia, por cima; a varredura recorta de cima para baixo. */}
        <div data-xray-film aria-hidden className="absolute inset-0">
          <img {...img} alt="" style={{ objectPosition: position }} className="xray-img absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-navy-300 mix-blend-color" />
        </div>
        <div data-xray-line aria-hidden className="xray-line">
          <span className={`${CONTAINER} label nums relative block -translate-y-[calc(100%+0.6rem)] text-right text-white`}>
            Varredura <span data-xray-readout>0%</span>
          </span>
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-700 via-navy-700/35 to-transparent" />

        <div className={`${CONTAINER} relative flex h-full flex-col justify-end pb-28 md:pb-16 lg:pb-20`}>
          <h2 data-reveal="lines" className="h1 max-w-[11em] text-balance text-white">
            {title}
          </h2>
        </div>
      </div>
    </div>
  );
}
