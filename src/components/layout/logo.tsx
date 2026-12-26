/** Marca provisional: un área delimitada y la parte ya construida. Reemplazar por el logotipo oficial. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-3 font-display text-[1.35rem] font-bold tracking-[-0.01em] text-white">
      <svg viewBox="0 0 28 28" width="26" height="26" aria-hidden fill="none">
        <path d="M10 2H2V26H26V18" stroke="currentColor" strokeWidth="2.5" />
        <path d="M14 2H26V14H14Z" fill="var(--color-cyan)" />
      </svg>
      AWEBM
    </span>
  );
}
