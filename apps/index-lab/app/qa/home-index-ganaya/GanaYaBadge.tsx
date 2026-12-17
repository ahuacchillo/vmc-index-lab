"use client";
import { useEffect, useState } from "react";
import type { JSX } from "react";

/** Badge «Ganá Ya» de las ofertas Negociables de Vendo Mis Cosas.
 *  Sale del prototipo de Julio/Aarón (GanaYa-flujo-completo 0ad58d1):
 *  - nombre escrito igual que en sus docs: «Ganá Ya»;
 *  - ícono «rayo», el elegido por defecto (GanaYaIcon.tsx, Material Symbols, viewBox 0 -960 960 960), en blanco;
 *  - color: 4 opciones con ?ganaya=1..4 (ver GANAYA_BADGE_CSS), distintas del teal de Negociable, el lila de Destacado y el naranja de En Vivo.
 *  Geometría de la `.offer-pill` de vmcsubastas.com: 18 px de alto, radio 999, 9 px, 700, mayúsculas y tracking .07em. */
export const GANAYA_BADGE_CSS = `
/* v4 (17/12): las 4 de la v3 se veían planas. Receta de chip «premium» de juegos y apps de recompensa, en su versión sobria:
   degradado vertical tipo metal (claro arriba, hondo abajo), filo de 1 px más claro arriba y más oscuro abajo (bisel), texto
   con un relieve de 1 px y un solo destello que barre por detrás del texto. Sin glow grande, sin parpadeo, sin brillos constantes.
   La animación corre 3 ciclos y se queda quieta (no compite con la oferta); con «reducir movimiento» no hay animación. */
.gy-badge { position: relative; isolation: isolate; overflow: hidden; box-sizing: border-box;
  display: inline-flex; align-items: center; gap: 4px; width: max-content; height: 18px; padding: 0 8px 0 5px;
  border: 1px solid transparent; border-radius: 999px;
  color: var(--gy-fg); font-size: 9px; font-weight: 800; line-height: 1; letter-spacing: .07em; text-transform: uppercase; white-space: nowrap;
  background: var(--gy-bg) padding-box, var(--gy-rim) border-box;
  box-shadow: rgba(255,255,255,var(--gy-hi)) 0 1px 0 inset, var(--gy-glow) 0 2px 6px; text-shadow: var(--gy-ts); }
.gy-badge svg { flex: none; width: 11px; height: 11px; color: var(--gy-icon); }
/* El destello va detrás del texto (z-index -1 dentro del isolate): nunca baja el contraste de las letras. */
.gy-badge::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit;
  background: linear-gradient(105deg, transparent 30%, var(--gy-shine) 50%, transparent 70%); transform: translateX(-130%); }
:root:not([data-gy="3"]) .gy-badge::after { animation: gy-shine 4s cubic-bezier(.4,0,.2,1) 1s 3; }
:root[data-gy="3"] .gy-badge svg { animation: gy-pulse 2.4s ease-in-out 1s 3; }
@keyframes gy-shine { 0% { transform: translateX(-130%); } 22%, 100% { transform: translateX(130%); } }
@keyframes gy-pulse { 0%, 100% { transform: scale(1); filter: none; } 30% { transform: scale(1.18); filter: drop-shadow(0 0 2px var(--gy-icon)); } 60% { transform: scale(1); filter: none; } }
@media (prefers-reduced-motion: reduce) { .gy-badge::after, .gy-badge svg { animation: none !important; } }
/* 4 opciones (?ganaya=1..4). Contraste del texto (WCAG) medido contra el color más claro del degradado para blanco y el más oscuro para tinta.
   1 Oro bruñido: oro de premio con tinta oscura (≥ 7.3:1) y el rayo en violeta de marca; el amarillo lo separa del naranja de En Vivo y
     es complementario del lila de Destacado, que queda al lado. Destello blanco.
   2 Noche con filo dorado: tinta casi negra (no violeta, para no confundirse con Destacado), filo de oro y rayo dorado; blanco 17:1.
     Destello dorado tenue. La versión «regal» navy + oro de los casinos sobrios.
   3 Magenta eléctrico: magenta hacia ciruela, blanco ≥ 4.8:1, rayo ámbar que late (sin destello): energía, el más «ahora».
   4 Lima eléctrica: verde lima de «gana» con tinta violeta de marca (12:1); muy visible en móvil, lejos del cian de la barra. Destello blanco. */
:root { --gy-bg: linear-gradient(180deg, #FFE38A 0%, #F2C14E 45%, #D9A21B 100%); --gy-rim: linear-gradient(180deg, #FFF4C7, #A8730C);
  --gy-fg: #2B1A00; --gy-icon: #3B1782; --gy-hi: .55; --gy-ts: rgba(255,255,255,.45) 0 1px 0; --gy-glow: rgba(169,115,12,.35); --gy-shine: rgba(255,255,255,.9); }
:root[data-gy="2"] { --gy-bg: linear-gradient(180deg, #2A2148 0%, #120D24 100%); --gy-rim: linear-gradient(135deg, #FFE38A, #A8730C 45%, #FFE38A 65%, #7A5200);
  --gy-fg: #fff; --gy-icon: #F2C14E; --gy-hi: .12; --gy-ts: rgba(0,0,0,.4) 0 1px 0; --gy-glow: rgba(18,13,36,.35); --gy-shine: rgba(255,227,138,.4); }
:root[data-gy="3"] { --gy-bg: linear-gradient(180deg, #D61F84 0%, #B0137A 55%, #8E0E58 100%); --gy-rim: linear-gradient(180deg, #FF8FD0, #6E0844);
  --gy-fg: #fff; --gy-icon: #FFD36E; --gy-hi: .3; --gy-ts: rgba(60,0,30,.45) 0 1px 0; --gy-glow: rgba(176,19,122,.4); --gy-shine: rgba(255,255,255,.5); }
:root[data-gy="4"] { --gy-bg: linear-gradient(180deg, #E4FF7A 0%, #B6F23A 50%, #8FD61F 100%); --gy-rim: linear-gradient(180deg, #F4FFD0, #5FA60E);
  --gy-fg: #14112B; --gy-icon: #3B1782; --gy-hi: .6; --gy-ts: rgba(255,255,255,.4) 0 1px 0; --gy-glow: rgba(95,166,14,.35); --gy-shine: rgba(255,255,255,.9); }
.gy-pick { position: fixed; left: 12px; bottom: 12px; z-index: 50; display: flex; align-items: center; gap: 4px; padding: 4px 6px; border-radius: 999px;
  background: rgba(255,255,255,.85); box-shadow: rgba(0,0,0,.12) 0 2px 8px; font: 600 10px/1 system-ui, sans-serif; color: #6B6878; opacity: .6; }
.gy-pick:hover, .gy-pick:focus-within { opacity: 1; }
.gy-pick button { width: 18px; height: 18px; padding: 0; border: 2px solid transparent; border-radius: 50%; cursor: pointer; }
.gy-pick button[aria-pressed="true"] { border-color: #14112B; }
@media (forced-colors: active) { .gy-badge { border-color: CanvasText; } }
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

const GY = [["1", "Oro bruñido", "#F2C14E"], ["2", "Noche con filo dorado", "#1A1430"], ["3", "Magenta eléctrico", "#B0137A"], ["4", "Lima eléctrica", "#B6F23A"]];

/** Selector chico para Julio: lee ?ganaya=1..4 (1 por defecto) y lo deja en la URL para compartir el link. */
export function GanaYaPicker(): JSX.Element {
  const [gy, setGy] = useState<string | null>(null); // null hasta leer la URL: si no, el primer efecto pisa ?ganaya con 1
  const [top, setTop] = useState(false); // dentro del iframe del teléfono no se muestra; manda el de afuera
  useEffect(() => { const v = new URLSearchParams(location.search).get("ganaya"); setGy(v && GY.some(([id]) => id === v) ? v : "1"); setTop(window === window.top); }, []);
  useEffect(() => {
    if (!gy) return;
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
