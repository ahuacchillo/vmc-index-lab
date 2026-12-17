"use client";
import { useEffect, useId, useState } from "react";
import type { JSX } from "react";

/** Badge «Ganá Ya» de las ofertas Negociables de Vendo Mis Cosas.
 *  Sale del prototipo de Julio/Aarón (GanaYa-flujo-completo 0ad58d1):
 *  - nombre escrito igual que en sus docs: «Ganá Ya»;
 *  - ícono «rayo» (el elegido en GanaYaIcon.tsx) redibujado como ícono esmerilado mini del set Vidrio;
 *  - color: 4 opciones con ?ganaya=1..4 (ver GANAYA_BADGE_CSS), distintas del teal de Negociable, el lila de Destacado y el naranja de En Vivo.
 *  Geometría de la `.offer-pill` de vmcsubastas.com: 18 px de alto, radio 999, 9 px, 700, mayúsculas y tracking .07em. */
export const GANAYA_BADGE_CSS = `
/* v4 (17/12): vidrio tipo iOS (Liquid Glass «tinted» + frosted) con colores del sistema y no colores nuevos.
   Receta: tinte translúcido + backdrop-filter blur/saturate, filo de luz de 1 px arriba, brillo especular en la mitad
   superior, sombra interna leve abajo, línea de 0,5 px para que el vidrio se vea también sobre blanco y un destello lento.
   El tinte lleva opacidad suficiente para que el texto pase AA en el peor caso (vidrio sobre blanco puro o negro puro),
   sin depender del blur. El destello y el especular van detrás del texto (z-index -1 dentro del isolate).
   La animación corre 3 ciclos y queda quieta; con «reducir movimiento» no hay animación. */
.gy-badge { position: relative; isolation: isolate; overflow: hidden; box-sizing: border-box;
  display: inline-flex; align-items: center; gap: 3px; width: max-content; height: 18px; padding: 0 8px 0 4px; border-radius: 999px;
  color: var(--gy-fg); font-size: 9px; font-weight: 800; line-height: 1; letter-spacing: .07em; text-transform: uppercase; white-space: nowrap;
  background: var(--gy-tint); -webkit-backdrop-filter: blur(10px) saturate(180%); backdrop-filter: blur(10px) saturate(180%);
  box-shadow: inset 0 1px 0 var(--gy-rim), inset 0 -1px 1.5px var(--gy-inner), 0 0 0 .5px var(--gy-line), 0 2px 8px var(--gy-drop);
  text-shadow: var(--gy-ts); }
.gy-badge::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit;
  background: linear-gradient(180deg, rgba(255,255,255,var(--gy-spec)) 0%, rgba(255,255,255,0) 58%); }
.gy-badge::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit;
  background: linear-gradient(100deg, transparent 32%, var(--gy-shine) 50%, transparent 68%); transform: translateX(-140%); }
.gy-badge svg { flex: none; width: 13px; height: 13px; overflow: visible; }
.gy-ico-s { fill: var(--gy-solid); } .gy-ico-g { fill: var(--gy-glass); fill-opacity: .72; } .gy-ico-e { fill: none; stroke: #fff; stroke-opacity: .45; stroke-width: 1.5; }
:root:not([data-gy="4"]) .gy-badge::after { animation: gy-shine 6s cubic-bezier(.4,0,.2,1) 1.2s 3; }
:root[data-gy="4"] .gy-badge svg { animation: gy-pulse 3s ease-in-out 1.2s 3; }
@keyframes gy-shine { 0% { transform: translateX(-140%); } 30%, 100% { transform: translateX(140%); } }
@keyframes gy-pulse { 0%, 100% { transform: scale(1); filter: none; } 35% { transform: scale(1.15); filter: drop-shadow(0 0 2.5px #ED8936); } 70% { transform: scale(1); filter: none; } }
@media (prefers-reduced-motion: reduce) { .gy-badge::after, .gy-badge svg { animation: none !important; } }
/* Colores solo del sistema: vault-800 #2E0F70, vault-700 #3B1782, vault-900 #22005C, vault-300 #CFBAFF (tokens Concorde),
   sólido #5A35C2 / vidrio #B9A6F2 de los íconos esmerilados y su estado naranja #ED8936 / #FFC995.
   Contraste del texto, peor caso (tinte + especular sobre blanco puro o negro puro):
   1 Vidrio violeta + rayo naranja: tinte vault-800 al 80 %, texto blanco ≥ 5,6:1. El rayo esmerilado naranja lo separa de Destacado.
   2 Vidrio claro (Clear): blanco al 74 %, texto vault-700 ≥ 7,6:1; sobre blanco lo define la línea violeta de 0,5 px y la sombra.
   3 Vidrio lila: vault-300 al 80 %, texto vault-900 ≥ 7,6:1.
   4 Vidrio violeta con filo naranja: como la 1, filo de luz naranja #FFC995 y el rayo que late una vez por ciclo en vez del destello. */
:root { --gy-tint: rgba(46,15,112,.8); --gy-fg: #fff; --gy-ts: rgba(34,0,92,.5) 0 1px 1px; --gy-rim: rgba(255,255,255,.5); --gy-inner: rgba(34,0,92,.45);
  --gy-line: rgba(34,0,92,.35); --gy-drop: rgba(46,15,112,.28); --gy-spec: .16; --gy-shine: rgba(255,255,255,.28); --gy-solid: #ED8936; --gy-glass: #FFC995; }
:root[data-gy="2"] { --gy-tint: rgba(255,255,255,.74); --gy-fg: #3B1782; --gy-ts: rgba(255,255,255,.6) 0 1px 0; --gy-rim: rgba(255,255,255,.95); --gy-inner: rgba(59,23,130,.14);
  --gy-line: rgba(90,53,194,.4); --gy-drop: rgba(59,23,130,.18); --gy-spec: .5; --gy-shine: rgba(255,255,255,.9); --gy-solid: #5A35C2; --gy-glass: #B9A6F2; }
:root[data-gy="3"] { --gy-tint: rgba(207,186,255,.8); --gy-fg: #22005C; --gy-ts: rgba(255,255,255,.45) 0 1px 0; --gy-rim: rgba(255,255,255,.85); --gy-inner: rgba(59,23,130,.2);
  --gy-line: rgba(90,53,194,.45); --gy-drop: rgba(59,23,130,.22); --gy-spec: .4; --gy-shine: rgba(255,255,255,.75); --gy-solid: #5A35C2; --gy-glass: #B9A6F2; }
:root[data-gy="4"] { --gy-rim: rgba(255,201,149,.95); --gy-line: rgba(237,137,54,.75); --gy-drop: rgba(237,137,54,.25); }
.gy-pick { position: fixed; left: 12px; bottom: 12px; z-index: 50; display: flex; align-items: center; gap: 4px; padding: 4px 6px; border-radius: 999px;
  background: rgba(255,255,255,.85); box-shadow: rgba(0,0,0,.12) 0 2px 8px; font: 600 10px/1 system-ui, sans-serif; color: #6B6878; opacity: .6; }
.gy-pick:hover, .gy-pick:focus-within { opacity: 1; }
.gy-pick button { width: 18px; height: 18px; padding: 0; border: 2px solid transparent; border-radius: 50%; cursor: pointer; }
.gy-pick button[aria-pressed="true"] { border-color: #14112B; }
@media (forced-colors: active) { .gy-badge { border: 1px solid CanvasText; } }
`;

/* Rayo esmerilado mini (receta de Vidrio.tsx, versión < 24 px sin detalle blanco): moneda sólida detrás (asoma alrededor), rayo de vidrio delante
   que la desenfoca donde se cruzan, filo blanco al 45 %. Colores por variable: violeta o el estado naranja del set. */
const RAYO = "M27 3 9.5 27H22l-3 18 19.5-25.5H26Z";
const MONEDA = <circle cx="25" cy="25" r="17" />;

export default function GanaYaBadge({ className = "" }: { className?: string }): JSX.Element {
  const id = useId().replace(/:/g, "");
  return (
    <span className={`gy-badge ${className}`}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <clipPath id={`${id}c`}><path d={RAYO} /></clipPath>
          <filter id={`${id}f`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" /></filter>
        </defs>
        <g className="gy-ico-s">{MONEDA}</g>
        <g clipPath={`url(#${id}c)`}>
          <g className="gy-ico-s" filter={`url(#${id}f)`}>{MONEDA}</g>
          <path className="gy-ico-g" d={RAYO} />
          <path className="gy-ico-e" d={RAYO} />
        </g>
      </svg>
      Ganá Ya
    </span>
  );
}

const GY = [["1", "Vidrio violeta + rayo naranja", "#2E0F70"], ["2", "Vidrio claro", "#FFFFFF"], ["3", "Vidrio lila", "#CFBAFF"], ["4", "Vidrio violeta con filo naranja", "#ED8936"]];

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
