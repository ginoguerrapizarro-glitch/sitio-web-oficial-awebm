/* Las tres capas de una página, dibujadas a la misma retícula (560×660). */
const N = "var(--color-navy)", C = "var(--color-cyan)", H = "var(--color-haze)";

export function DesignLayer() {
  return (
    <svg viewBox="0 0 560 660" className="size-full" aria-hidden>
      <path d="M0 0H560V660H0Z" fill="#fff" />
      <g fill={N}>
        <rect x="32" y="26" width="18" height="18" fill={C} /><rect x="60" y="30" width="62" height="10" />
        <rect x="318" y="32" width="38" height="6" /><rect x="374" y="32" width="38" height="6" />
        <rect x="444" y="20" width="84" height="30" />
      </g>
      <g fontFamily="var(--font-manrope)" fontWeight="700" fontSize="47" letterSpacing="-1.6" fill={N}>
        <text x="30" y="124">Lo que ven</text><text x="30" y="174">tus clientes.</text>
      </g>
      <g fill="var(--color-line)"><rect x="32" y="200" width="250" height="8" /><rect x="32" y="217" width="196" height="8" /></g>
      <rect x="32" y="246" width="122" height="38" fill={C} /><rect x="54" y="261" width="78" height="8" fill={N} />
      {/* Imagen: el valle */}
      <path d="M32 312H528V506H32Z" fill="var(--color-mist)" />
      <circle cx="402" cy="358" r="21" fill={C} />
      <path d="M32 506V462L112 398L160 432L250 342L300 388L336 364L424 446L470 420L528 462V506Z" fill="var(--color-line-navy)" />
      <path d="M250 342L300 388L282 398L262 384L244 402L222 370Z" fill="#fff" />
      <path d="M32 506V484L130 452L236 486L330 450L440 488L528 468V506Z" fill={N} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${32 + i * 172} 532)`}>
          <rect width="152" height="2" fill={N} /><rect y="20" width={[96, 78, 108][i]} height="10" fill={N} />
          <rect y="46" width="146" height="6" fill="var(--color-line)" /><rect y="60" width="130" height="6" fill="var(--color-line)" /><rect y="74" width="92" height="6" fill="var(--color-line)" />
        </g>
      ))}
    </svg>
  );
}

export function StructureLayer() {
  return (
    <svg viewBox="0 0 560 660" className="size-full" aria-hidden fill="none" stroke={C} strokeWidth="1.75">
      <path d="M1 1H559V659H1Z" fill={N} fillOpacity=".82" />
      <g fill={C} fillOpacity=".1" stroke="none">{Array.from({ length: 6 }, (_, i) => <rect key={i} x={32 + i * 86} y="0" width="66" height="660" />)}</g>
      <path d="M0 70H560" /><rect x="32" y="20" width="92" height="30" /><rect x="318" y="20" width="210" height="30" />
      <rect x="32" y="86" width="290" height="100" /><rect x="32" y="196" width="250" height="34" /><rect x="32" y="246" width="122" height="38" />
      <rect x="32" y="312" width="496" height="194" /><path d="M32 312L528 506M528 312L32 506" strokeWidth="1" />
      {[0, 1, 2].map((i) => <rect key={i} x={32 + i * 172} y="532" width="152" height="96" />)}
      <g fontFamily="var(--font-inter)" fontWeight="600" fontSize="17" fill={C} stroke="none">
        <text x="44" y="142">h1</text><text x="44" y="219">p</text><text x="44" y="271">a</text><text x="44" y="336">img</text>
        {[0, 1, 2].map((i) => <text key={i} x={44 + i * 172} y="556">h2</text>)}
      </g>
    </svg>
  );
}

const code: [number, [string, string][]][] = [
  [0, [["<header>", C]]],
  [1, [["<nav ", C], ["aria-label", H], ["=\"Principal\"", "#fff"], [" />", C]]],
  [0, [["</header>", C]]],
  [0, [["<main>", C]]],
  [1, [["<h1>", C], ["Lo que ven tus clientes.", "#fff"], ["</h1>", C]]],
  [1, [["<p>", C], ["Texto claro, en su lugar.", "#fff"], ["</p>", C]]],
  [1, [["<a ", C], ["href", H], ["=\"/contacto\"", "#fff"], [">", C]]],
  [2, [["Cotizar", "#fff"]]],
  [1, [["</a>", C]]],
  [1, [["<Image", C]]],
  [2, [["src", H], ["=\"/valle.avif\"", "#fff"]]],
  [2, [["alt", H], ["=\"Valle de Aconcagua\"", "#fff"]]],
  [2, [["loading", H], ["=\"eager\"", "#fff"]]],
  [1, [["/>", C]]],
  [1, [["{", H], ["servicios", "#fff"], [".map(", H], ["Servicio", C], [")}", H]]],
  [0, [["</main>", C]]],
];

export function CodeLayer() {
  return (
    <svg viewBox="0 0 560 660" className="size-full" aria-hidden>
      <path d="M1 1H559V659H1Z" fill="#161b3a" stroke="var(--color-line-navy)" strokeWidth="2" />
      <g fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" fontSize="21" xmlSpace="preserve">
        {code.map(([indent, parts], i) => (
          <text key={i} x={36 + indent * 28} y={58 + i * 37}>
            {parts.map(([t, fill], j) => <tspan key={j} fill={fill}>{t}</tspan>)}
          </text>
        ))}
      </g>
    </svg>
  );
}
