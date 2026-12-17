"use client";
import { useEffect, useRef, useState } from "react";
import type { JSX } from "react";

/** Badge «Ganá Ya» de las ofertas Negociables de Vendo Mis Cosas.
 *  Sale del prototipo de Julio/Aarón (GanaYa-flujo-completo 0ad58d1): nombre «Ganá Ya» y rayo de Material Symbols.
 *  Geometría de la `.offer-pill`: 18 px de alto, radio 999, 9 px, 700, mayúsculas y tracking .07em.
 *  Color (?ganaya): 1 Negociable con brillos (por defecto): el degradado de Negociable #00A9B0 → #3F7FD0 → #6A35D6
 *  con un reflejo arriba y dos destellos chicos (antes era fuego #be3d00 → violeta #6A35D6,
 *  texto blanco AA en los dos extremos (5.4:1 y 6.9:1). 2 Lila y 3 Lila → naranja; letras y rayo siempre blancos; 0 es el magenta anterior, para comparar.
 *  Animación (?gyanim, v9): con ~12 badges en pantalla, un bucle infinito pelea por la atención (NN/g), así que cada badge
 *  se mueve UNA vez al entrar en pantalla y otra al pasar el mouse por su card; nada en bucle y nada con prefers-reduced-motion.
 *  0 Sin animación · 1 Destello: una franja de luz cruza el badge · 2 Rayo: el rayo se carga (crece, brilla y vuelve)
 *  3 Degradado vivo: el fuego recorre el badge hacia el violeta · 4 Aparece: el badge entra con un rebote corto. */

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
/* 1 Negociable con brillos: reflejo arriba y dos destellos de 4 puntas (blancos) a la derecha; titilan una vez al aparecer. */
:root:not([data-gy]) .gy-badge, :root[data-gy="1"] .gy-badge { padding-right: 13px; }
:root:not([data-gy]) .gy-badge::before, :root[data-gy="1"] .gy-badge::before { content: ""; position: absolute; inset: 0; pointer-events: none; border-radius: inherit; z-index: -1;
  background:
    radial-gradient(circle at calc(100% - 6px) 30%, #fff 0 .8px, rgba(255,255,255,.6) 1.2px, transparent 2.6px),
    radial-gradient(circle at calc(100% - 11px) 76%, rgba(255,255,255,.9) 0 .5px, transparent 1.8px),
    linear-gradient(180deg, rgba(255,255,255,.38), rgba(255,255,255,.08) 48%, transparent 52%); }
${twice("gy-twinkle", "0%, 100% { opacity: 1; } 30% { opacity: .35; } 55% { opacity: 1; filter: brightness(1.6); }")}
:root .gy-badge.is-in::before { animation: gy-twinkle-a 1200ms ease-in-out 300ms both; }
:root :is(${HOVER}) .gy-badge.is-in::before { animation-name: gy-twinkle-b; animation-delay: 0ms; }
:root.gy-replay .gy-badge::before { animation: none !important; }
:root[data-gy]:not([data-gy="1"]) .gy-badge { --gy-m: color-mix(in oklab, var(--gy-a), var(--gy-b)); }
:root[data-gy="0"] .gy-badge { --gy-a: #e0359f; --gy-b: #ff5a5f; --gy-glow: rgba(168,28,116,.35); }
/* 2 Lila: lila de Destacado #8460e5 → acento #6B48DD; letras y rayo blancos (4.4:1 → 5.6:1, al filo de AA; la sombra de texto ayuda). */
:root[data-gy="2"] .gy-badge { --gy-a: #8460e5; --gy-b: #6B48DD; --gy-glow: rgba(107,72,221,.35); text-shadow: rgba(34,0,92,.35) 0 1px 2px; }
/* 3 Lila → naranja: lila #8460e5 → naranja Concorde #ED8936 (pedido del dueño, en vez del fuego). Con letras blancas el naranja
   queda bajo AA (2.4:1); la sombra de texto violeta ayuda a leerlo. */
:root[data-gy="3"] .gy-badge { --gy-a: #8460e5; --gy-b: #ED8936; --gy-glow: rgba(190,61,0,.3); text-shadow: rgba(34,0,92,.55) 0 1px 2px; }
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
:root[data-gya="3"] .gy-badge { background-image: linear-gradient(110deg, var(--gy-a), var(--gy-b) 50%, var(--gy-a)); background-size: 200% 100%; }
${twice("gy-flow", "from { background-position: 100% 0; } to { background-position: 0 0; }")}
${anim("3", "", "gy-flow", "1400ms")}

/* 4 Aparece */
${twice("gy-pop", "0% { transform: scale(.6); opacity: 0; } 60% { transform: scale(1.08); opacity: 1; } 100% { transform: none; }")}
${anim("4", "", "gy-pop", "500ms")}

:root.gy-replay .gy-badge, :root.gy-replay .gy-badge::after, :root.gy-replay .gy-badge svg { animation: none !important; }
@media (prefers-reduced-motion: reduce) { .gy-badge, .gy-badge::before, .gy-badge::after, .gy-badge svg { animation: none !important; } }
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

// ponytail: panel temporal para elegir color y animación; se borra cuando el dueño decida.
const COLORS = [["1", "Negociable con brillos", "linear-gradient(110deg,#00A9B0,#3F7FD0 45%,#6A35D6)"], ["2", "Lila", "linear-gradient(110deg,#8460e5,#6B48DD)"], ["3", "Lila → naranja", "linear-gradient(110deg,#8460e5,#ED8936)"], ["0", "Magenta (anterior)", "linear-gradient(110deg,#e0359f,#ff5a5f)"]];
const ANIMS = [["0", "Sin animación"], ["1", "Destello"], ["2", "Rayo"], ["3", "Degradado vivo"], ["4", "Aparece"]];

const fromUrl = (key: string, list: string[][], def: string) => {
  const v = typeof location === "undefined" ? null : new URLSearchParams(location.search).get(key);
  return v && list.some(([id]) => id === v) ? v : def;
};

/** Lee ?ganaya y ?gyanim, los deja en la URL para compartir el link y vuelve a correr la animación al cambiar.
 *  El estado se lee al crearse (no en un efecto): en dev el modo estricto repite los efectos y leería lo ya escrito.
 *  Dentro del iframe del teléfono no se muestra. */
export function GanaYaPicker(): JSX.Element {
  const [gy, setGy] = useState(() => fromUrl("ganaya", COLORS, "1"));
  const [gya, setGya] = useState(() => fromUrl("gyanim", ANIMS, "1"));
  const [top, setTop] = useState(false);
  useEffect(() => setTop(window === window.top), []);
  const replay = () => { const r = document.documentElement; r.classList.add("gy-replay"); void r.offsetWidth; r.classList.remove("gy-replay"); };
  useEffect(() => {
    const r = document.documentElement; r.dataset.gy = gy; r.dataset.gya = gya;
    const u = new URL(location.href); u.searchParams.set("ganaya", gy); u.searchParams.set("gyanim", gya); history.replaceState(null, "", u);
    replay();
  }, [gy, gya]);
  if (!top) return <></>;
  return (
    <div className="gy-pick" role="group" aria-label="Propuestas de Ganá Ya">
      <fieldset>
        <legend>Color</legend>
        {COLORS.map(([id, name, c]) => <button key={id} type="button" aria-pressed={gy === id} onClick={() => setGy(id)}><i style={{ background: c }} />{name}</button>)}
      </fieldset>
      <fieldset>
        <legend>Animación</legend>
        {ANIMS.map(([id, name]) => <button key={id} type="button" aria-pressed={gya === id} onClick={() => setGya(id)}>{name}</button>)}
      </fieldset>
      <button type="button" className="gy-pick__replay" onClick={replay}>Repetir animación</button>
    </div>
  );
}
