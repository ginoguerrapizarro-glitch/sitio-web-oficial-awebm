/** Una página que avanza de boceto a sitio publicado (etapas 0 a 3). */
export function PageGlyph({ stage }: { stage: number }) {
  const line = "var(--color-navy)";
  const filled = stage >= 2;
  return (
    <svg viewBox="0 0 120 150" aria-hidden className="h-auto w-28 overflow-visible md:w-32" fill="none" stroke={line} strokeWidth="1.25">
      <rect x=".6" y=".6" width="118.8" height="148.8" fill="#fff" strokeDasharray={stage === 0 ? "5 5" : undefined} />
      {stage >= 1 && (
        <>
          <path d="M0 16H120" />
          <rect x="10" y="28" width="58" height="9" fill={filled ? line : "none"} />
          <rect x="10" y="42" width="40" height="9" fill={filled ? line : "none"} />
          <rect x="10" y="60" width="26" height="10" stroke={filled ? "none" : line} fill={filled ? "var(--color-cyan)" : "none"} />
          <rect x="10" y="84" width="100" height="54" fill={filled ? "var(--color-mist)" : "none"} />
        </>
      )}
      {stage === 1 && <path d="M10 84L110 138M110 84L10 138" />}
      {stage >= 2 && <path d="M10 138L42 104L58 121L78 96L110 138Z" fill={line} stroke="none" />}
      {stage >= 3 && <><path d="M0 0H120V16H0Z" fill={line} /><path d="M90 128L90 150L96 145L100 154L105 152L101 143L109 142Z" fill="var(--color-cyan)" stroke={line} transform="translate(8 6)" /></>}
      {stage === 0 && <><path d="M20 34H84M20 46H100M20 58H64" strokeLinecap="round" strokeWidth="2.5" /></>}
    </svg>
  );
}
