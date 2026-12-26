import Image from "next/image";
import type { Project, ProjectMotif } from "@/data/projects";

const N = "var(--color-navy)", C = "var(--color-cyan)", M = "var(--color-mist)", L = "var(--color-line-navy)";

/** Motivos tomados del oficio de cada cliente. Se usan solo mientras no exista captura real. */
const motifs: Record<ProjectMotif, { bg: string; art: React.ReactNode }> = {
  // Plancha cortada: la línea de corte separa dos piezas
  corte: {
    bg: N,
    art: (
      <>
        <path d="M0 0H980L700 1000H0Z" fill={L} />
        <path d="M1010 0H1600V1000H730Z" fill="var(--color-ink)" />
        <path d="M995 0L835 571" stroke={C} strokeWidth="10" />
        <circle cx="835" cy="571" r="20" fill="#fff" />
        <g fill={N}>{[0, 1, 2].map((i) => <circle key={i} cx={180 + i * 190} cy="190" r="42" />)}</g>
        <path d="M130 820H560M130 800V840M560 800V840" stroke="var(--color-haze)" strokeWidth="4" />
      </>
    ),
  },
  // Surcos y semillas en germinación
  siembra: {
    bg: M,
    art: (
      <>
        {Array.from({ length: 5 }, (_, r) => (
          <g key={r}>
            <path d={`M0 ${190 + r * 180}H1600`} stroke={N} strokeWidth="4" />
            {Array.from({ length: 8 }, (_, c) => {
              const x = 110 + c * 197 + (r % 2) * 30, y = 190 + r * 180;
              const h = Math.max(0, (c + (4 - r)) * 9 - 20);
              return h > 0
                ? <g key={c}><path d={`M${x} ${y}V${y - h - 14}`} stroke={N} strokeWidth="6" /><path d={`M${x} ${y - h - 10}q${h * 0.7} ${-h * 0.15} ${h * 0.8} ${-h * 0.8}q${-h * 0.8} 0 ${-h * 0.8} ${h * 0.8}M${x} ${y - h - 4}q${-h * 0.7} ${-h * 0.15} ${-h * 0.8} ${-h * 0.7}q${h * 0.8} 0 ${h * 0.8} ${h * 0.7}`} fill={c === 7 && r === 0 ? C : N} /></g>
                : <ellipse key={c} cx={x} cy={y + 26} rx="15" ry="9" fill={N} />;
            })}
          </g>
        ))}
      </>
    ),
  },
  // El damero de Santiago, con una manzana destacada
  damero: {
    bg: "var(--color-cyan)",
    art: (
      <g transform="rotate(-9 800 500)">
        {Array.from({ length: 7 }, (_, r) =>
          Array.from({ length: 10 }, (_, c) => (
            <rect key={`${r}-${c}`} x={-120 + c * 190} y={-140 + r * 190} width="160" height="160"
              fill={r === 3 && c === 6 ? "#fff" : N} />
          )),
        )}
        <path d="M-200 690L1900 400" stroke="var(--color-cyan)" strokeWidth="46" />
      </g>
    ),
  },
  // Ensamble de cola de milano entre dos tablas
  ensamble: {
    bg: "var(--color-ink)",
    art: (
      <>
        <path d="M0 0H1600V1000H0Z" fill={M} />
        <path d="M0 0H760V90L960 50V290L760 250V410L960 370V630L760 590V750L960 710V950L760 910V1000H0Z" fill={N} />
        <g stroke={L} strokeWidth="4" fill="none">
          <path d="M0 160C260 130 420 190 760 165M0 330C240 370 500 300 740 330M0 500C300 470 460 530 760 500M0 670C240 640 520 700 740 670M0 850C300 880 480 810 860 835" />
        </g>
        <g stroke="var(--color-line)" strokeWidth="4"><path d="M1100 0V1000M1240 0V1000M1400 0V1000M1500 0V1000" /></g>
        <circle cx="860" cy="170" r="17" fill={C} /><circle cx="860" cy="500" r="17" fill={C} /><circle cx="860" cy="830" r="17" fill={C} />
      </>
    ),
  },
};

export function ProjectCover({ project, sizes, className = "" }: { project: Project; sizes: string; className?: string }) {
  if (project.image)
    return (
      <div className={`relative overflow-hidden bg-mist ${className}`}>
        <Image src={project.image} alt={`Sitio web de ${project.name}`} fill sizes={sizes} className="object-cover object-top" />
      </div>
    );
  const m = motifs[project.motif];
  return (
    <div className={`overflow-hidden ${className}`} style={{ background: m.bg }}>
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden className="size-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.025]">{m.art}</svg>
    </div>
  );
}
