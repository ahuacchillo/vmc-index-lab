import type { JSX } from "react";

/** Badge «Ganá Ya» de las ofertas Negociables de Vendo Mis Cosas.
 *  Sale del prototipo de Julio/Aarón (GanaYa-flujo-completo 0ad58d1):
 *  - nombre escrito igual que en sus docs: «Ganá Ya»;
 *  - ícono «rayo», el elegido por defecto (GanaYaIcon.tsx, Material Symbols, viewBox 0 -960 960 960), en blanco;
 *  - colores del estilo «magenta», el elegido por defecto del GanaYaButton (ganaya-propuesta-tokens.css:
 *    a #e0359f → b #ff5a5f), para que no se confunda con el teal de Negociable, el lila de Destacado ni el naranja de En Vivo.
 *  Geometría de la `.offer-pill` de vmcsubastas.com: 18 px de alto, radio 999, 9 px, 700, mayúsculas y tracking .07em. */
export const GANAYA_BADGE_CSS = `
.gy-badge { display: inline-flex; align-items: center; gap: 4px; width: max-content; height: 18px; padding: 0 8px 0 5px; border-radius: 999px;
  color: #fff; font-size: 9px; font-weight: 700; line-height: 1; letter-spacing: .07em; text-transform: uppercase; white-space: nowrap;
  background: linear-gradient(110deg, #e0359f 0%, #ff5a5f 100%);
  box-shadow: rgba(255,255,255,.35) 0 1px 0 inset, rgba(168,28,116,.35) 0 2px 6px; text-shadow: rgba(80,0,40,.25) 0 1px 2px; }
.gy-badge svg { flex: none; width: 11px; height: 11px; }
@media (forced-colors: active) { .gy-badge { border: 1px solid CanvasText; } }
`;

const RAYO = "M307.56-64.17l40-280H139.09l382.04-552.22h98.65l-40 320h251.31l-426 512.22h-97.53Z";

export default function GanaYaBadge({ className = "" }: { className?: string }): JSX.Element {
  return (
    <span className={`gy-badge ${className}`}>
      <svg viewBox="0 -960 960 960" aria-hidden="true"><path d={RAYO} fill="currentColor" /></svg>
      Ganá Ya
    </span>
  );
}
