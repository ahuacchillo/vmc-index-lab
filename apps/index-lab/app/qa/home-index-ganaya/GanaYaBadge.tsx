"use client";
import { useEffect, useRef, useState } from "react";
import type { JSX } from "react";

/** Badge «Ganá Ya» de las ofertas Negociables de Vendo Mis Cosas.
 *  Sale del prototipo de Julio/Aarón (GanaYa-flujo-completo 0ad58d1): nombre «Ganá Ya» y rayo de Material Symbols.
 *  Geometría de la `.offer-pill`: 18 px de alto, radio 999, 9 px, 700, mayúsculas y tracking .07em.
 *  Color (elegido por Julio, 17/12): el degradado de Negociable #00A9B0 → #3F7FD0 → #6A35D6, con letras y rayo blancos y sin brillos.
 *  Animación (?gyanim, v9): con ~12 badges en pantalla, un bucle infinito pelea por la atención (NN/g), así que cada badge
 *  se mueve UNA vez al entrar en pantalla y otra al pasar el mouse por su card; nada en bucle y nada con prefers-reduced-motion.
 *  0 Sin animación · 1 Destello: una franja de luz cruza el badge · 2 Rayo: el rayo se carga (crece, brilla y vuelve)
 *  3 Degradado vivo: el cian recorre el badge hacia el violeta · 4 Aparece: el badge entra con un rebote corto. */

const EASE = "cubic-bezier(.16,1,.3,1)"; // ease-out exponencial
const HOVER = ".hib-c2__item:hover, .offer-featured:hover, .offer-row:hover";
// Cada animación existe dos veces (-a al entrar, -b al pasar el mouse): cambiar de nombre la vuelve a correr.
const twice = (name: string, body: string) => `@keyframes ${name}-a { ${body} } @keyframes ${name}-b { ${body} }`;
const anim = (n: string, sel: string, name: string, dur: string) => `
:root[data-gya="${n}"] .gy-badge.is-in${sel} { animation: ${name}-a ${dur} ${EASE} 120ms both; }
:root[data-gya="${n}"] :is(${HOVER}) .gy-badge.is-in${sel} { animation-name: ${name}-b; animation-delay: 0ms; }`;

export const GANAYA_BADGE_CSS = `
.gy-badge { position: relative; isolation: isolate; overflow: hidden; box-sizing: border-box; display: inline-flex; align-items: center; gap: 4px; width: max-content; height: 18px; padding: 0 8px 0 5px; border-radius: 999px;
  color: #fff; font-size: 9px; font-weight: 700; line-height: 1; letter-spacing: .07em; text-transform: uppercase; white-space: nowrap;
  background: linear-gradient(110deg, var(--gy-a) 0%, var(--gy-m) 45%, var(--gy-b) 100%) 0 0 / 100% 100%;
  box-shadow: rgba(255,255,255,.3) 0 1px 0 inset, var(--gy-glow) 0 2px 6px; text-shadow: rgba(0,0,0,.2) 0 1px 2px;
  --gy-a: #00A9B0; --gy-m: #3F7FD0; --gy-b: #6A35D6; --gy-glow: rgba(63,127,208,.4); }
.gy-badge svg { position: relative; flex: none; width: 11px; height: 11px; }

/* 1 Destello */
.gy-badge::after { content: ""; position: absolute; inset: -2px auto -2px 0; width: 45%; pointer-events: none; transform: translateX(-160%) skewX(-20deg);
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent); }
${twice("gy-shine", "from { transform: translateX(-160%) skewX(-20deg); } to { transform: translateX(340%) skewX(-20deg); }")}
${anim("1", "::after", "gy-shine", "900ms")}

/* 2 Rayo */
${twice("gy-bolt", "0% { transform: none; filter: none; } 35% { transform: scale(1.4) rotate(-10deg); filter: drop-shadow(0 0 3px #ffd9b8); } 70% { transform: scale(.92); } 100% { transform: none; filter: none; }")}
${anim("2", " svg", "gy-bolt", "650ms")}

/* 3 Degradado vivo: el fondo mide el doble y viaja de una punta a la otra. */
:root[data-gya="3"] .gy-badge { background-image: linear-gradient(110deg, var(--gy-a), var(--gy-m) 25%, var(--gy-b) 50%, var(--gy-m) 75%, var(--gy-a)); background-size: 200% 100%; }
${twice("gy-flow", "from { background-position: 100% 0; } to { background-position: 0 0; }")}
${anim("3", "", "gy-flow", "1400ms")}

/* 4 Aparece */
${twice("gy-pop", "0% { transform: scale(.6); opacity: 0; } 60% { transform: scale(1.08); opacity: 1; } 100% { transform: none; }")}
${anim("4", "", "gy-pop", "500ms")}

:root.gy-replay .gy-badge, :root.gy-replay .gy-badge::after, :root.gy-replay .gy-badge svg { animation: none !important; }
@media (prefers-reduced-motion: reduce) { .gy-badge, .gy-badge::after, .gy-badge svg { animation: none !important; } }
@media (forced-colors: active) { .gy-badge { border: 1px solid CanvasText; } }

.gy-pick { position: fixed; left: 16px; top: 50%; transform: translateY(-50%); z-index: 2147483000; display: grid; gap: 14px; width: 172px; padding: 14px;
  border-radius: 16px; background: #fff; box-shadow: rgba(34,0,92,.3) 0 8px 24px; font: 600 12px/1.2 system-ui, sans-serif; color: #3b1782; }
.gy-pick fieldset { display: grid; gap: 4px; margin: 0; padding: 0; border: 0; }
.gy-pick legend { margin-bottom: 6px; padding: 0; font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #6B6878; }
.gy-pick button { display: flex; align-items: center; gap: 8px; width: 100%; padding: 7px 8px; border: 0; border-radius: 8px; background: none;
  font: inherit; color: inherit; text-align: left; cursor: pointer; }
.gy-pick button:hover { background: #F3EFFD; }
.gy-pick button[aria-pressed="true"] { background: #e8ddff; font-weight: 700; }
.gy-pick button:focus-visible { outline: 2px solid #6A35D6; outline-offset: 1px; }
.gy-pick i { flex: none; width: 16px; height: 16px; border-radius: 50%; }
.gy-pick .gy-pick__replay { justify-content: center; background: #3b1782; color: #fff; font-weight: 700; }
.gy-pick .gy-pick__replay:hover { background: #2e0f70; }
@media (max-width: 1100px) { .gy-pick { top: auto; bottom: 16px; transform: none; } }
`;

const RAYO = "M307.56-64.17l40-280H139.09l382.04-552.22h98.65l-40 320h251.31l-426 512.22h-97.53Z";

export default function GanaYaBadge({ className = "" }: { className?: string }): JSX.Element {
  const ref = useRef<HTMLSpanElement>(null);
  // Marca el badge con .is-in la primera vez que se ve: ahí corre la animación de entrada.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={ref} className={`gy-badge ${className}`}>
      <svg viewBox="0 -960 960 960" aria-hidden="true"><path d={RAYO} fill="currentColor" /></svg>
      Ganá Ya
    </span>
  );
}

// ponytail: panel temporal para elegir la animación; se borra cuando el dueño decida.
const ANIMS = [["0", "Sin animación"], ["1", "Destello"], ["2", "Rayo"], ["3", "Degradado vivo"], ["4", "Aparece"]];

const fromUrl = (key: string, list: string[][], def: string) => {
  const v = typeof location === "undefined" ? null : new URLSearchParams(location.search).get(key);
  return v && list.some(([id]) => id === v) ? v : def;
};

/** Lee ?gyanim, los deja en la URL para compartir el link y vuelve a correr la animación al cambiar.
 *  El estado se lee al crearse (no en un efecto): en dev el modo estricto repite los efectos y leería lo ya escrito.
 *  Dentro del iframe del teléfono no se muestra. */
export function GanaYaPicker(): JSX.Element {
  const [gya, setGya] = useState(() => fromUrl("gyanim", ANIMS, "1"));
  const [top, setTop] = useState(false);
  useEffect(() => setTop(window === window.top), []);
  const replay = () => { const r = document.documentElement; r.classList.add("gy-replay"); void r.offsetWidth; r.classList.remove("gy-replay"); };
  useEffect(() => {
    const r = document.documentElement; r.dataset.gya = gya;
    const u = new URL(location.href); u.searchParams.delete("ganaya"); u.searchParams.set("gyanim", gya); history.replaceState(null, "", u);
    replay();
  }, [gya]);
  if (!top) return <></>;
  return (
    <div className="gy-pick" role="group" aria-label="Animación de Ganá Ya">
      <fieldset>
        <legend>Animación</legend>
        {ANIMS.map(([id, name]) => <button key={id} type="button" aria-pressed={gya === id} onClick={() => setGya(id)}>{name}</button>)}
      </fieldset>
      <button type="button" className="gy-pick__replay" onClick={replay}>Repetir animación</button>
    </div>
  );
}
