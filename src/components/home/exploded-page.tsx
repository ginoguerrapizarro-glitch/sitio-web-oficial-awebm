"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { domAnimation, LazyMotion, m, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { CodeLayer, DesignLayer, StructureLayer } from "./scene-layers";

const layers = [
  { id: "diseno", label: "Diseño", note: "Lo que ven tus clientes.", z: 1, art: <DesignLayer /> },
  { id: "estructura", label: "Estructura", note: "El orden que los guía.", z: 0, art: <StructureLayer /> },
  { id: "desarrollo", label: "Desarrollo", note: "Lo que lo hace funcionar.", z: -1, art: <CodeLayer /> },
] as const;

const GAP = 190;
const TILT_X = 57;
const TILT_Z = -36;
const spring = { stiffness: 70, damping: 20, mass: 0.7 };

function Layer({ level, gap, dimmed, children }: { level: number; gap: MotionValue<number>; dimmed: boolean; children: ReactNode }) {
  const z = useTransform(gap, (g) => level * g);
  return (
    <m.div className="scene-layer absolute inset-0" style={{ z, opacity: dimmed ? 0.16 : 1 }}>
      {children}
    </m.div>
  );
}

/**
 * Una página web separada en sus capas. Al avanzar el scroll, las capas se
 * juntan y queda el sitio terminado. Planos CSS 3D: texto nítido, sin WebGL.
 */
export function ExplodedPage() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);

  // Depende de la posición de la escena: en móvil aparece más abajo y debe verse separada primero
  const scene = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scene, offset: ["center 0.45", "end 0.2"] });
  const gap = useTransform(scrollYProgress, [0, 1], [GAP, 6]);
  const rotateX = useSpring(TILT_X, spring);
  const rotateZ = useSpring(TILT_Z, spring);

  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const section = root.current?.closest("section");
    if (!section) return;
    const move = (e: PointerEvent) => {
      rotateZ.set(TILT_Z + (e.clientX / window.innerWidth - 0.5) * 9);
      rotateX.set(TILT_X - (e.clientY / window.innerHeight - 0.5) * 7);
    };
    const leave = () => { rotateX.set(TILT_X); rotateZ.set(TILT_Z); };
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", leave);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
    };
  }, [reduced, rotateX, rotateZ]);

  const fixedGap = useTransform(() => GAP);

  return (
    <LazyMotion features={domAnimation} strict>
      <div ref={root}>
        <div ref={scene} className="scene relative" aria-hidden>
          <div className="scene-stage">
            <m.div className="absolute inset-0" style={{ rotateX, rotateZ, transformStyle: "preserve-3d" }}>
              {[...layers].reverse().map((l) => (
                <Layer key={l.id} level={l.z} gap={reduced ? fixedGap : gap} dimmed={active !== null && active !== l.id}>{l.art}</Layer>
              ))}
            </m.div>
          </div>
        </div>
        <ul className="relative mt-6 grid grid-cols-3 gap-x-3 border-t border-line-navy lg:mt-2" aria-label="Capas de un sitio web">
          {layers.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                aria-pressed={active === l.id}
                onClick={() => setActive((a) => (a === l.id ? null : l.id))}
                className="-mt-px flex h-full w-full flex-col justify-start border-t-2 border-transparent pt-3 pb-2 text-left transition-colors hover:border-cyan aria-pressed:border-cyan"
              >
                <span className="block font-display font-semibold text-white">{l.label}</span>
                <span className="mt-0.5 block text-sm leading-snug">{l.note}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </LazyMotion>
  );
}
