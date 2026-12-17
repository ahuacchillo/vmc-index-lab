"use client";
import { useEffect, useId, useState } from "react";
import type { JSX } from "react";

/** Badge «Ganá Ya» de las ofertas Negociables de Vendo Mis Cosas.
 *  Sale del prototipo de Julio/Aarón (GanaYa-flujo-completo 0ad58d1):
 *  - nombre escrito igual que en sus docs: «Ganá Ya»;
 *  - ícono «rayo» (el elegido en GanaYaIcon.tsx) redibujado como ícono esmerilado mini del set Vidrio;
 *  - diseño: 4 conceptos con ?ganaya=1..4 (ver GANAYA_BADGE_CSS); alto de 18 px como la `.offer-pill` para no romper la fila. */
export const GANAYA_BADGE_CSS = `
/* v4 (17/12): 4 conceptos de diseño (no de color) con dos reglas fijas: colores del sistema y vidrio tipo iOS en línea con los
   íconos esmerilados. Colores: vault-900 #22005C, vault-800 #2E0F70, vault-700 #3B1782, vault-300 #CFBAFF (tokens Concorde),
   sólido #5A35C2 / vidrio #B9A6F2 del set Vidrio y su estado naranja #ED8936 / #FFC995. Nada más.
   Vidrio = tinte translúcido + backdrop-filter blur/saturate, filo de luz de 1 px arriba, especular en la mitad de arriba,
   sombra interna leve y línea de 0,5 px para que se vea sobre blanco. Los tintes tienen opacidad suficiente para que el texto
   pase AA en el peor caso (sobre blanco puro o negro puro) sin depender del blur.
   1 Moneda que asoma: píldora de vidrio claro y la moneda-rayo naranja más grande que la píldora; en minúsculas, la moneda gira al aparecer.
   2 Cinta: cinta de vidrio naranja con la punta en cola de golondrina, tinta violeta y rayo esmerilado violeta; mayúsculas espaciadas;
     un destello lento la recorre. Naranja y no violeta para no competir con «Destacado»; la tinta oscura y la cola la separan de «En vivo».
   3 Sello: sobre la foto solo un sello redondo de vidrio con el rayo (la palabra queda para lectores de pantalla y en el título);
     en el listado sobre blanco, la palabra en línea sin caja, como «Guest favorite» de Airbnb.
   4 Dos piezas: cápsula partida, el rayo en vidrio violeta y la palabra en vidrio lila, como una etiqueta compuesta; destello lento.
   Animación: aparición de 300 ms y un gesto que se repite 3 veces y queda quieto; con «reducir movimiento», nada se mueve. */
.gy-badge { position: relative; isolation: isolate; overflow: hidden; box-sizing: border-box; display: inline-flex; align-items: center;
  width: max-content; height: 18px; white-space: nowrap; line-height: 1; font-weight: 800; vertical-align: middle;
  --gy-solid: #ED8936; --gy-glass: #FFC995; animation: gy-in .3s cubic-bezier(.2,.8,.2,1) .15s backwards; }
.gy-ico { flex: none; display: block; width: 13px; height: 13px; overflow: visible; }
.gy-ico-s { fill: var(--gy-solid); } .gy-ico-g { fill: var(--gy-glass); fill-opacity: .72; } .gy-ico-e { fill: none; stroke: #fff; stroke-opacity: .45; stroke-width: 1.5; }
/* vidrio: capas comunes. ::before especular, ::after destello; ambos detrás del texto. */
.gy-glass { -webkit-backdrop-filter: blur(10px) saturate(180%); backdrop-filter: blur(10px) saturate(180%); }
.gy-badge::before, .gy-badge::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit; }
.gy-badge::before { background: linear-gradient(180deg, rgba(255,255,255,var(--gy-spec, 0)) 0%, rgba(255,255,255,0) 58%); }
.gy-badge::after { background: linear-gradient(100deg, transparent 32%, var(--gy-shine, transparent) 50%, transparent 68%); transform: translateX(-140%); }
@keyframes gy-in { from { opacity: 0; transform: translateY(3px) scale(.92); } }
@keyframes gy-shine { 0% { transform: translateX(-140%); } 30%, 100% { transform: translateX(140%); } }
@keyframes gy-flip { 0%, 30%, 100% { transform: rotateY(0); } 15% { transform: rotateY(180deg); } }
@keyframes gy-glow { 0%, 100% { transform: scale(1); filter: none; } 30% { transform: scale(1.12); filter: drop-shadow(0 0 3px #ED8936); } 60% { transform: scale(1); filter: none; } }

/* 1 · Moneda que asoma (por defecto) */
:root:not([data-gy]) .gy-badge, :root[data-gy="1"] .gy-badge {
  height: 18px; padding: 0 8px 0 0; margin-left: 4px; overflow: visible; border-radius: 999px; gap: 3px;
  background: rgba(255,255,255,.76); color: #3B1782; font-size: 10px; letter-spacing: .01em;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.95), inset 0 -1px 1.5px rgba(59,23,130,.14), 0 0 0 .5px rgba(90,53,194,.4), 0 2px 8px rgba(59,23,130,.18);
  --gy-spec: .5; }
:root:not([data-gy]) .gy-ico, :root[data-gy="1"] .gy-ico { width: 21px; height: 21px; margin: -2px 0 -2px -4px;
  filter: drop-shadow(0 1px 1.5px rgba(59,23,130,.35)); animation: gy-flip 4s cubic-bezier(.4,0,.2,1) .6s 3; }

/* 2 · Cinta */
:root[data-gy="2"] .gy-badge { gap: 4px; padding: 0 13px 0 5px; border-radius: 4px 0 0 4px;
  clip-path: polygon(0 0, 100% 0, calc(100% - 6px) 50%, 100% 100%, 0 100%);
  background: rgba(237,137,54,.88); color: #22005C; font-size: 9px; letter-spacing: .1em; text-transform: uppercase; text-shadow: rgba(255,255,255,.3) 0 1px 0;
  box-shadow: inset 0 1px 0 rgba(255,201,149,.95), inset 0 -1px 1.5px rgba(34,0,92,.25); --gy-spec: .2; --gy-shine: rgba(255,255,255,.45);
  --gy-solid: #5A35C2; --gy-glass: #B9A6F2; }
:root[data-gy="2"] .gy-badge::after { animation: gy-shine 6s cubic-bezier(.4,0,.2,1) 1.2s 3; }

/* 3 · Sello */
:root[data-gy="3"] .gy-badge { width: 24px; height: 24px; justify-content: center; border-radius: 50%;
  background: rgba(255,255,255,.76); box-shadow: inset 0 1px 0 rgba(255,255,255,.95), inset 0 -1px 2px rgba(59,23,130,.16), 0 0 0 .5px rgba(90,53,194,.4), 0 2px 8px rgba(59,23,130,.2); --gy-spec: .5; }
:root[data-gy="3"] .gy-badge .gy-txt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
:root[data-gy="3"] .gy-ico { width: 17px; height: 17px; animation: gy-glow 3s ease-in-out 1.2s 3; }
:root[data-gy="3"] .offer-row__main .gy-badge { width: max-content; height: 16px; gap: 3px; border-radius: 0; background: none; box-shadow: none; overflow: visible;
  color: #3B1782; font-size: 11px; letter-spacing: 0; --gy-spec: 0; }
:root[data-gy="3"] .offer-row__main .gy-badge .gy-txt { position: static; width: auto; height: auto; overflow: visible; clip-path: none; }
:root[data-gy="3"] .offer-row__main .gy-ico { width: 15px; height: 15px; }
:root[data-gy="3"] .offer-featured__pills { align-items: center; }
:root[data-gy="3"] .hib-c2__media .hib-c2__gy { bottom: 14px; }

/* 4 · Dos piezas */
:root[data-gy="4"] .gy-badge { padding: 0; border-radius: 999px; font-size: 9.5px; letter-spacing: .02em;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.7), 0 0 0 .5px rgba(90,53,194,.45), 0 2px 8px rgba(59,23,130,.2); --gy-shine: rgba(255,255,255,.45); }
:root[data-gy="4"] .gy-ico { box-sizing: content-box; width: 13px; height: 13px; padding: 2.5px 4px 2.5px 6px; background: rgba(46,15,112,.82);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.4); }
:root[data-gy="4"] .gy-txt { display: flex; align-items: center; height: 100%; padding: 0 8px 0 6px; background: rgba(207,186,255,.82); color: #22005C;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.85), inset 0 -1px 1.5px rgba(59,23,130,.2); text-shadow: rgba(255,255,255,.45) 0 1px 0; }
:root[data-gy="4"] .gy-badge::after { z-index: 1; mix-blend-mode: soft-light; animation: gy-shine 6s cubic-bezier(.4,0,.2,1) 1.2s 3; }

:is(.offer-featured, .offer-row, .hib-c2__item):hover .gy-ico { transform: scale(1.08); transition: transform .2s; }
@media (prefers-reduced-motion: reduce) { .gy-badge, .gy-badge::after, .gy-ico { animation: none !important; transition: none !important; } :is(.offer-featured, .offer-row, .hib-c2__item):hover .gy-ico { transform: none; } }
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
    <span className={`gy-badge gy-glass ${className}`} title="Ganá Ya">
      <svg className="gy-ico" viewBox="0 0 48 48" aria-hidden="true">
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
      <span className="gy-txt">Ganá Ya</span>
    </span>
  );
}

const GY = [["1", "Moneda que asoma", "#ED8936"], ["2", "Cinta", "#ED8936"], ["3", "Sello", "#FFFFFF"], ["4", "Dos piezas", "#CFBAFF"]];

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
    <div className="gy-pick" role="group" aria-label="Diseño de Ganá Ya">
      Ganá Ya
      {GY.map(([id, name, c]) => <button key={id} type="button" title={`${id} · ${name}`} aria-label={name} aria-pressed={gy === id} style={{ background: c }} onClick={() => setGy(id)} />)}
    </div>
  );
}
