"use client";
import { useEffect, useState } from "react";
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
  background: linear-gradient(110deg, var(--gy-a), var(--gy-b));
  box-shadow: rgba(255,255,255,.3) 0 1px 0 inset, var(--gy-glow) 0 2px 6px; text-shadow: rgba(0,0,0,.2) 0 1px 2px; }
.gy-badge svg { flex: none; width: 11px; height: 11px; color: var(--gy-icon, currentColor); }
/* 4 opciones de color (Julio, 17/12: «prueba otros colores»). Todas AA (≥ 4.5:1) con el texto blanco en ambos extremos.
   1 Esmeralda: verde = ganar; lejos del violeta de Destacado y del naranja de En Vivo, y oscuro frente al cian claro de la barra (5.4:1).
   2 Oro viejo: el «oro» del prototipo bajado a bronce para pasar AA (5.2:1); lee como premio.
   3 Fuego: el «fuego» del prototipo en su tono AA (#c9300f, 5.4:1) hacia el magenta oscuro; energía del rayo, rojo y no naranja.
   4 Noche + rayo naranja: tinta de VMC con el rayo en naranja Concorde #ED8936, el único uso posible del naranja
     (de fondo con texto blanco da 2.6:1); sobrio y con 14:1. */
:root { --gy-a: #087A4B; --gy-b: #065C3E; --gy-glow: rgba(6,92,62,.35); }
:root[data-gy="2"] { --gy-a: #946200; --gy-b: #6E4300; --gy-glow: rgba(110,67,0,.35); }
:root[data-gy="3"] { --gy-a: #C9300F; --gy-b: #A81C74; --gy-glow: rgba(168,28,116,.35); }
:root[data-gy="4"] { --gy-a: #2A2350; --gy-b: #14112B; --gy-glow: rgba(20,17,43,.35); --gy-icon: #ED8936; }
.gy-pick { position: fixed; left: 12px; bottom: 12px; z-index: 50; display: flex; align-items: center; gap: 4px; padding: 4px 6px; border-radius: 999px;
  background: rgba(255,255,255,.85); box-shadow: rgba(0,0,0,.12) 0 2px 8px; font: 600 10px/1 system-ui, sans-serif; color: #6B6878; opacity: .6; }
.gy-pick:hover, .gy-pick:focus-within { opacity: 1; }
.gy-pick button { width: 18px; height: 18px; padding: 0; border: 2px solid transparent; border-radius: 50%; cursor: pointer; }
.gy-pick button[aria-pressed="true"] { border-color: #14112B; }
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

const GY = [["1", "Esmeralda", "#087A4B"], ["2", "Oro viejo", "#946200"], ["3", "Fuego", "#C9300F"], ["4", "Noche + rayo naranja", "#2A2350"]];

/** Selector chico para Julio: lee ?ganaya=1..4 (1 por defecto) y lo deja en la URL para compartir el link. */
export function GanaYaPicker(): JSX.Element {
  const [gy, setGy] = useState("1");
  const [top, setTop] = useState(false); // dentro del iframe del teléfono no se muestra; manda el de afuera
  useEffect(() => { const v = new URLSearchParams(location.search).get("ganaya"); if (v && GY.some(([id]) => id === v)) setGy(v); setTop(window === window.top); }, []);
  useEffect(() => {
    document.documentElement.dataset.gy = gy;
    const u = new URL(location.href); u.searchParams.set("ganaya", gy); history.replaceState(null, "", u);
  }, [gy]);
  if (!top) return <></>;
  return (
    <div className="gy-pick" role="group" aria-label="Color de Ganá Ya">
      Ganá Ya
      {GY.map(([id, name, c]) => <button key={id} type="button" title={`${id} · ${name}`} aria-label={name} aria-pressed={gy === id} style={{ background: c }} onClick={() => setGy(id)} />)}
    </div>
  );
}
