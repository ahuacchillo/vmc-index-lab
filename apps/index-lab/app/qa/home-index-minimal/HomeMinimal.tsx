"use client";

/**
 * Home VMC · variante ecommerce (/qa/home-index-minimal). Mismo contenido de ejemplo que la v2 (/qa/home-index-rebase),
 * reordenado para comprar: header con buscador y departamentos, campaña compacta + VMC ahora, una grilla principal
 * filtrable por modalidad, Vende tus cosas, categorías, tiendas, una zona «Vende en VMC» y footer.
 * Piezas de Concorde (Button, OfferCard, BadgeStatus, ProfileButton) + íconos de vidrio.
 * La v2 queda intacta: de ella solo se importan sus datos. Crítica y decisiones: evidence/home-index-minimal/CRITICA.md.
 */

import { BadgeStatus, Button, OfferCard, ProfileButton } from "@vmc/concorde-adapter";
import { useEffect, useId, useRef, useState } from "react";
import type { JSX, KeyboardEvent, ReactNode, RefObject } from "react";

import { AdStrip, CATEGORIES, COMPANIES, STORES, VMC_COSAS } from "../home-index-rebase/HomeIndexBlock";
import type { LotData } from "../home-index-rebase/LotCards";
import VmcAhora, { VmcAhoraTicker } from "../home-index-rebase/VmcAhora";
import { Vidrio, type Sec } from "../home-index-rebase/Vidrio";
import s from "./HomeMinimal.module.css";

// ── Datos derivados ───────────────────────────────────────────────────────────
// Las dos tiendas de la v2 en una sola grilla, intercaladas; la tienda pasa a ser un dato de la tarjeta.
type Lot = LotData & { store: string };
const LOTS: Lot[] = (() => {
  const [a, b] = STORES.map((st) => st.lots.map((l) => ({ ...l, store: st.name })));
  return a.flatMap((l, i) => (b[i] ? [l, b[i]] : [l])).concat(b.slice(a.length));
})();

type Filter = "todos" | "live" | "negotiable";
const FILTERS: { id: Filter; label: string; help: string }[] = [
  { id: "todos", label: "Todos", help: "Subastas en vivo y lotes que reciben ofertas, de todas las tiendas." },
  { id: "live", label: "En vivo", help: "Puja en tiempo real y llévate el lote al cierre de la subasta." },
  { id: "negotiable", label: "Recibe ofertas", help: "Haz tu propuesta y cierra el precio directo con el vendedor." },
];

// Tiendas: las de la v2 (Empresas + tiendas con lotes). Autoplan y Mapfre usan el total de su tienda.
const SHOPS = COMPANIES.map((c) => {
  const st = STORES.find((x) => x.name === c.name);
  return { ...c, lots: st ? `${st.total} lotes` : c.lots };
});

// Accesos del header: lo que ofrecía el sidebar viejo, ahora con texto y su ícono de vidrio.
const QUICK: { label: string; href: string; icon: Sec; live?: boolean }[] = [
  { label: "Subastas en vivo", href: "#lotes", icon: "participaciones", live: true },
  { label: "Recibe ofertas", href: "#lotes", icon: "negociaciones" },
  { label: "Vende tu carro", href: "#vende", icon: "publicar" },
  { label: "Valoriza tu carro", href: "#vende", icon: "valorizaciones" },
  { label: "Vende tus cosas", href: "#cosas", icon: "vender" },
  { label: "Tiendas y empresas", href: "#tiendas", icon: "empresa" },
];

// Hero compacto: las tres campañas de la v2, copy en «carro».
const SLIDES = [
  { tab: "Canal de WhatsApp", title: "Entérate primero de las subastas", lead: "Recibe los lotes nuevos antes que nadie.",
    cta: "Unirme al canal", img: "/banners/vmc/hero-whatsapp-c.jpg", pos: "72% 35%" },
  { tab: "Publica tu carro", title: "Publica tu carro y recibe ofertas", lead: "Compradores verificados te hacen propuestas.",
    cta: "Publicar mi carro", img: "/banners/vmc/hero-publica.jpg", pos: "18% 35%" },
  { tab: "Tú pones el precio", title: "Tú pones el precio y el 100% es tuyo", lead: "Negocia directo con los compradores.",
    cta: "Publica ahora", img: "/banners/vmc/hero-negociable-a.jpg", pos: "50% 30%" },
];
const AUTOPLAY_MS = 7000;

// ── Íconos de línea del header (mismo trazo) ──────────────────────────────────
const I = {
  search: <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>,
  close: <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>,
  chev: <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden><path d="M7.5 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  arrow: <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>,
};

// Favoritos no está en el set de Vidrio.tsx (compartido con la v2): corazón de vidrio local con la misma receta de capas.
// ponytail: copia de la estructura de <Vidrio>; si el corazón se vuelve parte del set, muévelo allá.
function VidrioHeart({ size = 24 }: { size?: number }): JSX.Element {
  const id = useId().replace(/:/g, "");
  const back = <circle cx="34" cy="14" r="10" />;
  const front = <path d="M24 42S6 32.5 6 20a9.5 9.5 0 0 1 18-4.3A9.5 9.5 0 0 1 42 20c0 12.5-18 22-18 22z" />;
  return <svg className="vd vd--fav" viewBox="0 0 48 48" width={size} height={size} aria-hidden>
    <defs><clipPath id={`${id}c`}>{front}</clipPath><filter id={`${id}f`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" /></filter></defs>
    <g className="vd-bk">{back}</g>
    <g className="vd-gl"><g className="vd-gx"><g clipPath={`url(#${id}c)`}>
      <g className="vd-bl" filter={`url(#${id}f)`}>{back}</g><g className="vd-glass">{front}</g><g className="vd-edge">{front}</g>
    </g><path d="M14 20.5a5 5 0 0 1 5-5" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" /></g></g>
  </svg>;
}

// ── Header ────────────────────────────────────────────────────────────────────
// Selector de categoría del buscador: listbox propio (patrón «select-only combobox» de la APG) en vez del <select> nativo.
const PICK: { label: string; icon: Sec; meta?: string }[] = [
  { label: "Todo VMC", icon: "compras" },
  ...CATEGORIES.map((c) => ({ label: c.label, icon: c.vd as Sec, meta: c.count })),
];

function CatPicker(): JSX.Element {
  const uid = useId().replace(/:/g, "");
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const [act, setAct] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", off);
    return () => document.removeEventListener("pointerdown", off);
  }, [open]);
  useEffect(() => { if (open) document.getElementById(`${uid}-${act}`)?.scrollIntoView({ block: "nearest" }); }, [open, act, uid]);
  const show = (i: number) => { setAct(i); setOpen(true); };
  const pick = (i: number) => { setSel(i); setOpen(false); btn.current?.focus(); };
  const onKey = (e: KeyboardEvent) => {
    const last = PICK.length - 1;
    const k = e.key;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(k)) { e.preventDefault(); show(sel); }
      return;
    }
    if (k === "ArrowDown") setAct((a) => Math.min(a + 1, last));
    else if (k === "ArrowUp") setAct((a) => Math.max(a - 1, 0));
    else if (k === "Home") setAct(0);
    else if (k === "End") setAct(last);
    else if (k === "Enter" || k === " ") pick(act);
    else if (k === "Escape") setOpen(false);
    else if (k === "Tab") { setSel(act); setOpen(false); return; }
    else if (k.length === 1) { // salto por letra
      const i = PICK.findIndex((o, n) => n > act && o.label.toLowerCase().startsWith(k.toLowerCase()));
      const j = i >= 0 ? i : PICK.findIndex((o) => o.label.toLowerCase().startsWith(k.toLowerCase()));
      if (j >= 0) setAct(j);
    } else return;
    e.preventDefault();
  };
  const cur = PICK[sel];
  return (
    <div className={s.pick} ref={root} data-open={open || undefined}>
      <input type="hidden" name="cat" value={sel ? cur.label : ""} />
      <button ref={btn} type="button" role="combobox" className={s.pickBtn} aria-label={`Categoría: ${cur.label}`}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={`${uid}-list`} aria-activedescendant={open ? `${uid}-${act}` : undefined}
        onClick={() => (open ? setOpen(false) : show(sel))} onKeyDown={onKey}>
        <span className={s.pickVal}>{sel ? cur.label : "Todo"}</span>
        <svg className={s.pickChev} width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open ? (
        <ul id={`${uid}-list`} role="listbox" className={s.pickList} aria-label="Buscar en">
          {PICK.map((o, i) => (
            <li key={o.label} id={`${uid}-${i}`} role="option" aria-selected={i === sel} data-act={i === act || undefined}
              className="vd-host" onPointerMove={() => setAct(i)} onClick={() => pick(i)}>
              <Vidrio s={o.icon} size={26} />
              <span>{o.label}{o.meta ? <small>{o.meta}</small> : null}</span>
              {i === sel ? <svg className={s.pickCk} width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="m3.5 8.5 3 3 6-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function SearchBar({ id, cat }: { id: string; cat?: boolean }): JSX.Element {
  return (
    <form className={s.searchRow} role="search" onSubmit={(e) => e.preventDefault()}>
      <div className={s.search}>
        <label className={s.searchField} htmlFor={id}>
          <span className={s.sr}>Qué buscas</span>
          <input id={id} type="search" name="q" placeholder="Busca carros, maquinaria o artículos" autoComplete="off" />
        </label>
        {cat ? <CatPicker /> : null}
        <button type="submit" className={s.searchGo} aria-label="Buscar">{I.search}</button>
      </div>
    </form>
  );
}


// Íconos de línea blancos para la barra morada (los de vidrio pierden contraste sobre morado).
const HI = {
  garage: <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d="M3 20V9l9-5 9 5v11" /><path d="M7 20v-6h10v6M7 17h10" /></svg>,
  heart: <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z" /></svg>,
  user: <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" /></svg>,
  menu: <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>,
};

// Header en clave Best Buy: una barra sólida de marca (Menú, logo, buscador ancho, accesos con etiqueta)
// y debajo una fila fina de enlaces de texto en el mismo tono.
function SiteHeader({ menu, onMenu }: { menu: boolean; onMenu: () => void }): JSX.Element {
  return (
    <>
      <header className={s.bar}>
        <div className={s.barIn}>
          <a href="/qa/home-index-minimal" className={s.logo}><img src="/assets/brand/logo-voyager.svg" alt="VMC Subastas" /></a>
          <button type="button" className={s.menuBtn} onClick={onMenu} aria-haspopup="dialog" aria-expanded={menu}>{HI.menu}<span>Menú</span></button>
          <div className={s.searchSlot}><SearchBar id="q-desk" cat /></div>
          <nav className={s.acts} aria-label="Tu cuenta">
            <a href="#" className={s.act}>{HI.user}<span>Ingresa</span></a>
            <a href="#" className={s.act}>{HI.garage}<span>Mi Garaje</span></a>
            <a href="#" className={s.act}>{HI.heart}<span>Favoritos</span></a>
          </nav>
        </div>
        <div className={s.searchMobile}><SearchBar id="q-mob" /></div>
      </header>
      <nav className={s.sub} aria-label="Accesos rápidos">
        <div className={s.subIn}>
          {QUICK.map((q) => (
            <a key={q.label} href={q.href}>{q.live ? <i className={s.liveDot} aria-hidden /> : null}{q.label}</a>
          ))}
          <a href="#" className={s.subEnd}>Ayuda</a>
        </div>
      </nav>
    </>
  );
}

// Menú de categorías: <dialog> nativo (foco atrapado, Esc y fondo sin código propio).
// Escritorio: mega menú bajo el header, en columnas de texto. Móvil: panel lateral con la misma lista.
function Departments({ open, onClose }: { open: boolean; onClose: () => void }): JSX.Element {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      const h = document.querySelector("header");
      d.style.setProperty("--top", `${Math.round(h?.getBoundingClientRect().bottom ?? 0)}px`);
      d.showModal();
      d.querySelector<HTMLElement>("button")?.focus();
    }
    if (!open && d.open) d.close();
  }, [open]);
  const live = LOTS.filter((l) => l.variant === "live").length;
  const neg = LOTS.length - live;
  const vehic = CATEGORIES[0];
  const list = (title: string, items: { label: string; href: string; icon: Sec | "fav"; meta?: string; live?: boolean }[]) => (
    <section className={s.depCol}>
      <h3>{title}</h3>
      <ul>
        {items.map((it) => (
          <li key={it.label}>
            <a href={it.href} onClick={onClose} className="vd-host">
              <span className={s.depIco}>{it.icon === "fav" ? <VidrioHeart size={24} /> : <Vidrio s={it.icon} size={24} />}{it.live ? <i className={s.liveDot} aria-hidden /> : null}</span>
              <span>{it.label}</span>
              {it.meta ? <small>{it.meta}</small> : null}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
  return (
    <dialog ref={ref} className={s.dep} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} aria-label="Comprar por categoría">
      <div className={s.depIn}>
        <header className={s.depHead}>
          <img src="/assets/brand/logo-voyager.svg" alt="VMC Subastas" />
          <p className={s.depHello}>Hola, <a href="#">ingresa</a> o <a href="#">regístrate</a></p>
          <button type="button" onClick={onClose} aria-label="Cerrar menú">{I.close}</button>
        </header>
        <div className={s.depCols}>
          {list("Categorías", CATEGORIES.map((c) => ({ label: c.label, href: "#categorias", icon: c.vd as Sec, meta: c.count })))}
          {list("Compra", [
            { label: "Subastas en vivo", href: "#lotes", icon: "participaciones", meta: `${live} ahora`, live: true },
            { label: "Recibe ofertas", href: "#lotes", icon: "negociaciones", meta: `${neg} lotes` },
            { label: "Tiendas y empresas", href: "#tiendas", icon: "empresa", meta: `${SHOPS.length} tiendas` },
          ])}
          {list("Vende", [
            { label: "Vende tu carro", href: "#vende", icon: "publicar" },
            { label: "Valoriza tu carro", href: "#vende", icon: "valorizaciones" },
            { label: "Vende tus cosas", href: "#cosas", icon: "vender" },
          ])}
          {list("Tu cuenta", [
            { label: "Mi Garaje", href: "#", icon: "auto" },
            { label: "Favoritos", href: "#", icon: "fav" },
          ])}
          <a href="#categorias" onClick={onClose} className={s.depPromo}>
            <img src={vehic.imageSrc} alt="" loading="lazy" />
            <span><b>Carros en subasta</b><small>{vehic.count}</small><span className={s.link}>Ver carros{I.arrow}</span></span>
          </a>
        </div>
      </div>
    </dialog>
  );
}

// ── Secciones ─────────────────────────────────────────────────────────────────
function Head({ title, sub, action, id, children }: { title: string; sub?: string; action?: string; id?: string; children?: ReactNode }): JSX.Element {
  return (
    <header className={s.head}>
      <div><h2 id={id}>{title}</h2>{sub ? <p>{sub}</p> : null}</div>
      {children}
      {action ? <ProfileButton href="#">{action}</ProfileButton> : null}
    </header>
  );
}

function Hero(): JSX.Element {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((x) => (x + 1) % SLIDES.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [i, paused]);
  const sl = SLIDES[i];
  return (
    <section className={s.hero} data-paused={paused || undefined} aria-roledescription="carrusel" aria-label="Campañas de VMC"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className={s.heroMedia}>
        {SLIDES.map((x, k) => <img key={x.img} src={x.img} alt="" data-on={k === i || undefined} style={{ objectPosition: x.pos }} />)}
      </div>
      <div className={s.heroCopy} aria-live="polite">
        <h2 key={sl.title}>{sl.title}</h2>
        <p>{sl.lead}</p>
        <Button variant="primary" className={s.cta}>{sl.cta}</Button>
      </div>
      <div className={s.heroTabs} role="tablist" aria-label="Elegir campaña">
        {SLIDES.map((x, k) => (
          <button key={x.tab} type="button" role="tab" aria-selected={k === i} aria-label={x.tab} onClick={() => setI(k)}>
            <i aria-hidden key={k === i ? `on-${i}-${paused}` : "off"} />
          </button>
        ))}
      </div>
    </section>
  );
}

// VMC ahora: columna del alto del hero en escritorio; en móvil, franja de una línea que despliega el feed.
// El copy del feed sale de feedPlan.ts, compartido con la v2, y dice «auto». Aquí se reescribe a «carro» al pintar.
// ponytail: parche de texto con MutationObserver; corregir feedPlan.ts cuando la v2 acepte el cambio y borrar esto.
const CARRO: Record<string, string> = { auto: "carro", autos: "carros", Auto: "Carro", Autos: "Carros" };
function useCarro(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const re = /\b(auto|autos|Auto|Autos)\b/g;
    const fix = () => {
      // Solo texto visible: el feed trae su CSS en un <style> y ahí «auto» es un valor de CSS.
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement?.closest("style,script") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        const v = n.nodeValue ?? "";
        const r = v.replace(re, (m) => CARRO[m]);
        if (r !== v) n.nodeValue = r;
      }
      el.querySelectorAll("[aria-label],[alt]").forEach((x) => {
        for (const a of ["aria-label", "alt"]) {
          const v = x.getAttribute(a);
          if (v && re.test(v)) x.setAttribute(a, v.replace(re, (m) => CARRO[m]));
          re.lastIndex = 0;
        }
      });
    };
    fix();
    const mo = new MutationObserver(fix);
    mo.observe(el, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["aria-label", "alt"] });
    return () => mo.disconnect();
  }, [ref]);
}

function Live(): JSX.Element {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useCarro(ref);
  return (
    <div className={s.live} ref={ref}>
      <div className={s.feed}><VmcAhora view="normal" /></div>
      <div className={s.ticker}>
        {open ? <div className={s.tickerFeed}><VmcAhora view="normal" more /></div> : <VmcAhoraTicker onOpen={() => setOpen(true)} />}
      </div>
    </div>
  );
}

function badge(variant: "live" | "negotiable"): JSX.Element {
  return variant === "live" ? <BadgeStatus variant="live" /> : <span className={s.negPill}>Recibe ofertas</span>;
}

// Vitrina de una fila (patrón Best Buy): scroll horizontal con snap y flechas que aparecen solo si hay más.
function Shelf({ label, kind = "cards", children }: { label: string; kind?: "cards" | "cards6" | "circles"; children: ReactNode }): JSX.Element {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const sync = () => setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync); ro.observe(el);
    return () => { el.removeEventListener("scroll", sync); ro.disconnect(); };
  }, [children]);
  const go = (d: 1 | -1) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.9, behavior: "smooth" });
  return (
    <div className={s.shelf}>
      <div ref={rail} className={`${s.shelfRail} ${kind === "circles" ? s.circles : `${s.grid} ${kind === "cards6" ? s.cols6 : s.cols5}`}`} role="group" aria-label={label}>
        {children}
      </div>
      <button type="button" className={`${s.shelfBtn} ${s.shelfPrev}`} aria-label="Anteriores" hidden={edge.start} onClick={() => go(-1)}>{I.chev}</button>
      <button type="button" className={s.shelfBtn} aria-label="Siguientes" hidden={edge.end} onClick={() => go(1)}>{I.chev}</button>
    </div>
  );
}

// Círculo con imagen y etiqueta debajo (patrón «Shop deals by category»).
function Circle({ href, label, meta, children, logo }: { href: string; label: string; meta?: string; children: ReactNode; logo?: boolean }): JSX.Element {
  return (
    <a href={href} className={`${s.circle} vd-host`} data-logo={logo || undefined}>
      <span className={s.circleImg}>{children}</span>
      <b>{label}</b>
      {meta ? <small>{meta}</small> : null}
    </a>
  );
}

function MainGrid(): JSX.Element {
  const [f, setF] = useState<Filter>("todos");
  const count = (id: Filter) => LOTS.filter((l) => id === "todos" || l.variant === id).length;
  const lots = LOTS.filter((l) => f === "todos" || l.variant === f);
  const help = FILTERS.find((x) => x.id === f)?.help;
  return (
    <section id="lotes" className={s.section} aria-labelledby="lotes-h">
      <Head title="Lotes disponibles" id="lotes-h" action={`Ver los ${count(f)}`}>
        <div className={s.seg} role="group" aria-label="Filtrar por modalidad">
          {FILTERS.map((x) => (
            <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => setF(x.id)}>
              {x.id === "live" ? <i className={s.liveDot} aria-hidden /> : null}{x.label}<span>{count(x.id)}</span>
            </button>
          ))}
        </div>
      </Head>
      <p className={s.help} aria-live="polite">{help}</p>
      {lots.length ? (
        <Shelf label="Lotes" key={f}>
          {lots.map((l) => (
            <OfferCard key={`${l.store}-${l.name}`} variant={l.variant} name={l.name} year={`${l.year} · ${l.km} · ${l.store}`} price={l.price}
              imageSrc={l.imageSrc} imageAlt={`${l.name} ${l.year}`} badge={badge(l.variant)} />
          ))}
        </Shelf>
      ) : (
        <div className={s.empty}><b>No hay lotes en esta modalidad ahora.</b><button type="button" onClick={() => setF("todos")}>Ver todos los lotes</button></div>
      )}
    </section>
  );
}

function Cosas(): JSX.Element {
  return (
    <section id="cosas" className={s.section} aria-labelledby="cosas-h">
      <Head title="Vende tus cosas" id="cosas-h" sub="Artículos de personas como tú. Haz tu propuesta." action="Ver todo" />
      <Shelf label="Vende tus cosas" kind="cards6">
        {VMC_COSAS.map(([name, img]) => (
          <OfferCard key={img} variant="negotiable" name={name} year="Recibe propuestas" imageSrc={`/demo/vendo-mis-cosas/${img}.jpg`} />
        ))}
      </Shelf>
    </section>
  );
}

function Categories(): JSX.Element {
  const live = LOTS.filter((l) => l.variant === "live").length;
  return (
    <section id="categorias" className={s.section} aria-labelledby="cat-h">
      <Head title="Explora por categoría" id="cat-h" />
      <Shelf label="Categorías" kind="circles">
        <Circle href="#lotes" label="Subastas en vivo" meta={`${live} ahora`}><Vidrio s="participaciones" size={84} /></Circle>
        {CATEGORIES.map((c) => (
          <Circle key={c.label} href="#" label={c.label} meta={c.count}><img src={`/demo/categorias/${c.vd}.png`} alt="" loading="lazy" /></Circle>
        ))}
        <Circle href="#cosas" label="Vende tus cosas" meta={`${VMC_COSAS.length} artículos`}><img src="/demo/categorias/cosas.png" alt="" loading="lazy" /></Circle>
      </Shelf>
    </section>
  );
}

function Shops(): JSX.Element {
  return (
    <section id="tiendas" className={s.section} aria-labelledby="tiendas-h">
      <Head title="Tiendas en VMC" id="tiendas-h" action="Ver todas" />
      <Shelf label="Tiendas" kind="circles">
        {SHOPS.map((c) => (
          <Circle key={c.name} href="#" label={c.name} meta={c.lots} logo><img src={c.logo} alt="" loading="lazy" /></Circle>
        ))}
      </Shelf>
    </section>
  );
}

// Zona del vendedor: Valoriza → publica → beneficio, y la publicidad para empresas al final.
function Sell(): JSX.Element {
  return (
    <section id="vende" className={s.section} aria-labelledby="vende-h">
      <Head title="Vende en VMC" id="vende-h" sub="Conoce cuánto vale tu carro, publícalo y recibe ofertas de compradores verificados." />
      <div className={s.sell}>
        <a href="#" className={s.valoriza}>
          <img src="/banners/vmc/campana-valor.jpg" alt="" loading="lazy" />
          <div>
            <h3>¿Cuánto vale tu carro?</h3>
            <p>Responde unas preguntas y conoce su valor estimado y cómo cambia en el tiempo.</p>
            <span className={s.link}>Valoriza tu carro{I.arrow}</span>
          </div>
        </a>
        <div className={s.sellList}>
          <a href="https://www.vmcsubastas.com/landing-subascars" className={s.sellRow}>
            <img src="/banners/vmc/vende-auto.jpg" alt="" loading="lazy" />
            <div><h3>¿Vendes tu carro?</h3><p>Publica en minutos y deja que VMC filtre las ofertas por ti.</p><span className={s.link}>Publica tu carro{I.arrow}</span></div>
          </a>
          <a href="https://www.subastop.com/cita#vende" className={s.sellRow}>
            <img src="/banners/vmc/vende-flota.jpg" alt="" loading="lazy" />
            <div><h3>¿Vendes varios vehículos?</h3><p>Para empresas, propietarios y concesionarios con seminuevos.</p><span className={s.link}>Agenda tu consultoría gratis{I.arrow}</span></div>
          </a>
        </div>
        <aside className={s.benefit} aria-label="Beneficios de SubasCars">
          <img className={s.person} src="/demo/sell/seller-phone-man.png" alt="" loading="lazy" />
          <span className={s.coin}>25 SubasCoins · 0% comisión</span>
          <h3>Un solo pago, hasta que lo vendas</h3>
          <p>Sin pagos mensuales ni renovaciones: el 100% de la venta es tuyo.</p>
          <Button variant="primary" className={s.cta} onClick={() => { window.location.href = "https://www.vmcsubastas.com/landing-subascars"; }}>Publica ahora</Button>
        </aside>
      </div>
      <div className={s.ad}><AdStrip /></div>
    </section>
  );
}

function Footer(): JSX.Element {
  const cols: [string, string[]][] = [
    ["Compra", ["Subastas en vivo", "Recibe ofertas", "Cómo comprar"]],
    ["Vende", ["Vende tu carro", "Valoriza tu carro", "Vende tus cosas"]],
    ["Ayuda", ["Centro de ayuda", "Términos y condiciones", "Libro de reclamaciones"]],
  ];
  return (
    <footer className={s.footer}>
      <div className={s.footIn}>
        <img src="/assets/brand/logo-voyager.svg" alt="VMC Subastas" />
        {cols.map(([t, links]) => (
          <nav key={t} aria-label={t}><h3>{t}</h3><ul>{links.map((l) => <li key={l}><a href="#">{l}</a></li>)}</ul></nav>
        ))}
      </div>
      <p className={s.legal}>© 2026 SUBASTOP S.A.C.</p>
    </footer>
  );
}

export default function HomeMinimal(): JSX.Element {
  const [menu, setMenu] = useState(false);
  return (
    <div className={s.root}>
      <SiteHeader menu={menu} onMenu={() => setMenu(true)} />
      <Departments open={menu} onClose={() => setMenu(false)} />
      <main className={s.page}>
        <h1 className={s.sr}>VMC Subastas: carros, maquinaria y cosas en subasta y con ofertas</h1>
        <div className={s.top}>
          <Hero />
          <Live />
        </div>
        <Categories />
        <MainGrid />
        <Cosas />
        <Shops />
        <Sell />
      </main>
      <Footer />
    </div>
  );
}
