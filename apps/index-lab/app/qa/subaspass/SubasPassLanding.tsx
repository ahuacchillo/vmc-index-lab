"use client";

/**
 * Landing SubasPass, rediseño tipo tienda (30/11/2026). Parte de la landing vigente (vmcsubastas.com/subaspass):
 * mismos 4 planes, precios, duraciones, enlaces de compra (login → /subaspass/checkout?planId=N) y preguntas frecuentes.
 * Lo nuevo es la forma: eliges el plan como en un carrito (tarjetas + resumen fijo con el botón de compra),
 * cuánto sale al mes y cuánto ahorras frente al mensual (calculado con los precios reales), y el «sin / con SubasPass».
 * Sin datos inventados: nada de renovación, reembolsos ni «más vendido» (no están en la página vigente).
 * Shell = el del Index (HomeIndexRebase): Header, Sidebar y SidebarMobile de Concorde, Button de Concorde, vidrio y Vidrio.
 */
import { Button, Header, Sidebar, SidebarMenuButton, SidebarMobile } from "@vmc/concorde-adapter";
import { useEffect, useRef, useState } from "react";
import type { JSX } from "react";

import shell from "../home-index-rebase/HomeIndexRebase.module.css";
import { GLASS_CSS } from "../home-index-rebase/glass";
import { Vidrio, type Sec } from "../home-index-rebase/Vidrio";

const SITE = "https://www.vmcsubastas.com";
const buy = (planId: number) => `${SITE}/login?redirect_after_to=${encodeURIComponent(`/subaspass/checkout?planId=${planId}`)}`;

type Plan = { id: number; name: string; price: number; days: number; months: number; text: string };
// Precios, duraciones, planId y textos de la landing vigente (30/11/2026).
const PLANS: Plan[] = [
  { id: 4, name: "Mensual", price: 30, days: 30, months: 1, text: "Acceso total durante 1 mes calendario" },
  { id: 2, name: "Trimestral", price: 50, days: 90, months: 3, text: "Acceso libre y continuo durante 3 meses calendario" },
  { id: 3, name: "Semestral", price: 80, days: 180, months: 6, text: "Acceso total durante 6 meses calendario" },
  { id: 1, name: "Anual", price: 120, days: 365, months: 12, text: "Acceso libre, continuo y preferencial durante 12 meses calendario" },
];
const MONTHLY = PLANS[0].price;
const perMonth = (p: Plan) => p.price / p.months;
const saving = (p: Plan) => MONTHLY * p.months - p.price;
const soles = (n: number) => `S/ ${Number.isInteger(n) ? n : n.toFixed(2)}`;
const BEST = PLANS.reduce((a, b) => (perMonth(b) < perMonth(a) ? b : a));

const PERKS: { icon: Sec; title: string; text: string }[] = [
  { icon: "billetera", title: "Consignación 0", text: "En todas las subastas" },
  { icon: "participaciones", title: "Participa sin límite", text: "Mientras dure tu pase" },
  { icon: "verificado", title: "Se activa al instante", text: "Tu cuenta pasa a VIP" },
];

const STEPS: { icon: Sec; title: string; text: string }[] = [
  { icon: "fecha", title: "Elige tu plan", text: "De 1 a 12 meses, el que vaya con tu ritmo." },
  { icon: "billetera", title: "Págalo", text: "Con tus SubasCoins o con el monto exacto del pase." },
  { icon: "participaciones", title: "Participa", text: "Consignación 0 en cada subasta activa, desde ese momento." },
];

const SIN = ["Cargas SubasCoins para consignar en cada subasta", "Cada oferta nueva, otra consignación", "Revisas tu saldo antes de entrar"];
const CON = ["Consignación 0 en todas las subastas", "Un solo pago por todo el plan", "Entras a la oferta que quieras, cuando quieras"];

const FAQ: [string, string][] = [
  ["¿Qué es el SubasPass?", "Es la membresía VIP de Subastop. Con ella participas en las ofertas de VMC con consignación 0 durante la vigencia de tu plan, en todas las subastas del marketplace."],
  ["¿Cuál es el costo de SubasPass y cómo se compra?", "Depende de la duración: S/ 30 el mensual, S/ 50 el trimestral, S/ 80 el semestral y S/ 120 el anual. Lo pagas con tus SubasCoins disponibles o con el monto exacto del pase, desde esta misma página."],
  ["¿Puedo participar en ofertas ilimitadas con SubasPass?", "Sí. Mientras tu plan esté vigente, consignas con valor 0 en todas las ofertas, sin límite."],
  ["¿Cómo se activa mi acceso a las subastas?", "Al instante. Cuando lo compras, tu cuenta pasa a ser VIP y participas con valor 0 en cada subasta activa."],
  ["¿Qué gano frente a consignar con SubasCoins?", "Con una sola membresía entras a todas las ofertas sin cargar fondos para consignar en cada proceso. Es para quien participa seguido y quiere moverse con agilidad."],
];

function PassBody({ id }: { id: "d" | "m" }): JSX.Element {
  const [sel, setSel] = useState<Plan>(BEST);
  const plans = useRef<HTMLElement>(null);
  const hero = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  // Barra de compra del móvil: aparece al dejar el hero (un observer, sin scroll handler).
  useEffect(() => {
    const el = hero.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const toPlans = () => plans.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  const go = () => { window.location.href = buy(sel.id); };

  return (
    <div className="sp">
      {/* ── Hero: el pase como objeto, el plan elegido se refleja en la tarjeta ── */}
      <section className="sp-hero" ref={hero} aria-label="SubasPass">
        <div className="sp-hero__copy">
          <p className="sp-kicker">SubasPass · membresía VIP de VMC</p>
          <h1><span>Tu pase.</span> <span>Tu estrategia.</span> <em>Tu momento.</em></h1>
          <p className="sp-hero__lead">Imagina entrar a la subasta que te gusta <b>sin pensar en consignar</b>. Con SubasPass, cada oferta queda a un toque.</p>
          <div className="sp-hero__actions">
            <Button variant="primary" onClick={toPlans}>Elegir mi plan</Button>
            <span className="sp-hero__from">Desde <b>{soles(perMonth(BEST))}</b> al mes</span>
          </div>
        </div>
        <div className="sp-pass" aria-hidden>
          <div className="sp-pass__card" key={sel.id}>
            <div className="sp-pass__top"><img src="/assets/brand/logo-voyager.svg" alt="" /><span>VIP</span></div>
            <strong>SubasPass</strong>
            <p>{sel.name} · {sel.days} días</p>
            <dl>
              <div><dt>Consignación</dt><dd>S/ 0</dd></div>
              <div><dt>Subastas</dt><dd>Todas</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <ul className="sp-perks" aria-label="Qué te da SubasPass">
        {PERKS.map((p) => <li key={p.title}><Vidrio s={p.icon} size={32} /><div><strong>{p.title}</strong><span>{p.text}</span></div></li>)}
      </ul>

      {/* ── Planes: tarjetas como radios + resumen tipo carrito ── */}
      <section className="sp-sec sp-plans" ref={plans} aria-labelledby={`sp-plans-${id}`}>
        <header className="sp-head">
          <h2 id={`sp-plans-${id}`}>¿Por cuánto tiempo <span>quieres tu pase?</span></h2>
          <p>Mientras más largo tu pase, menos pagas al mes.</p>
        </header>
        <div className="sp-plans__grid">
          <fieldset className="sp-plans__list">
            <legend className="sp-vh">Elige tu plan SubasPass</legend>
            {PLANS.map((p) => (
              <label key={p.id} className="sp-plan" data-best={p === BEST || undefined}>
                <input type="radio" name={`sp-plan-${id}`} checked={sel.id === p.id} onChange={() => setSel(p)} />
                {p === BEST ? <span className="sp-plan__tag">Mejor precio por mes</span> : null}
                <span className="sp-plan__name">{p.name}<small>{p.days} días</small></span>
                <span className="sp-plan__price"><b>{soles(p.price)}</b><small>{p.months > 1 ? `${soles(perMonth(p))} al mes` : "pago único"}</small></span>
                <span className="sp-plan__save" data-none={saving(p) > 0 ? undefined : true}>{saving(p) > 0 ? `Ahorras ${soles(saving(p))} frente al mensual` : "Para probar un mes"}</span>
              </label>
            ))}
          </fieldset>
          <aside className="sp-cart" aria-label="Tu plan">
            <p className="sp-cart__label">Tu plan</p>
            <p className="sp-cart__name">SubasPass {sel.name}</p>
            <p className="sp-cart__text">{sel.text}.</p>
            <dl>
              <div><dt>Duración</dt><dd>{sel.days} días</dd></div>
              <div><dt>Consignación</dt><dd>S/ 0 en todas</dd></div>
              {saving(sel) > 0 ? <div><dt>Ahorro frente al mensual</dt><dd className="sp-cart__save">{soles(saving(sel))}</dd></div> : null}
              <div className="sp-cart__total"><dt>Total</dt><dd>{soles(sel.price)}</dd></div>
            </dl>
            <Button variant="primary" onClick={go}>Adquirir SubasPass</Button>
            <p className="sp-cart__note">Pagas con SubasCoins o con el monto exacto. Se activa al instante.</p>
          </aside>
        </div>
      </section>

      {/* ── Cómo funciona ── */}
      <section className="sp-sec" aria-labelledby={`sp-how-${id}`}>
        <header className="sp-head">
          <h2 id={`sp-how-${id}`}>Tres pasos y <span>ya estás dentro</span></h2>
        </header>
        <ol className="sp-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}><Vidrio s={s.icon} size={40} /><small>Paso {i + 1}</small><strong>{s.title}</strong><span>{s.text}</span></li>
          ))}
        </ol>
      </section>

      {/* ── Sin / con SubasPass ── */}
      <section className="sp-sec" aria-labelledby={`sp-vs-${id}`}>
        <header className="sp-head sp-head--center">
          <h2 id={`sp-vs-${id}`}>Misma subasta, <span>otra forma de entrar</span></h2>
        </header>
        <div className="sp-vs">
          <div className="sp-vs__col sp-vs__col--sin"><h3>Sin SubasPass</h3><ul>{SIN.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="sp-vs__col sp-vs__col--con"><h3>Con SubasPass</h3><ul>{CON.map((t) => <li key={t}>{t}</li>)}</ul>
            <button type="button" className="hib-glass" onClick={toPlans}>Ver los planes</button>
          </div>
        </div>
      </section>

      {/* ── Preguntas frecuentes + ayuda ── */}
      <section className="sp-sec sp-faq" aria-labelledby={`sp-faq-${id}`}>
        <header className="sp-head">
          <h2 id={`sp-faq-${id}`}>Preguntas <span>frecuentes</span></h2>
          <p>¿Otra duda? <a href={`${SITE}/centro-de-ayuda`}>Ve al Centro de Ayuda</a></p>
        </header>
        <div className="sp-faq__list">
          {FAQ.map(([q, a]) => (
            <details key={q} name={`sp-faq-${id}`}>
              <summary><span>{q}</span><i aria-hidden /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        {id === "d" ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "FAQPage",
          mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }) }} /> : null}
      </section>

      {/* Barra de compra fija (solo móvil): plan elegido + botón. */}
      <div className="sp-dock" data-on={pastHero || undefined} aria-hidden={!pastHero}>
        <span><small>SubasPass {sel.name}</small><b>{soles(sel.price)}</b></span>
        <Button variant="primary" onClick={go} tabIndex={pastHero ? 0 : -1}>Adquirir</Button>
      </div>
      <style>{GLASS_CSS + SP_CSS}</style>
    </div>
  );
}

const SP_CSS = `
.sp { --ink: #191C1C; --muted: #6B6878; --v900: #1C0B4F; --v800: #2E0F70; --v700: #3B1782; --v500: #8460E5; --lav: #F5F0FF; --line: #ECE6FB; --peach: var(--vmc-color-orange-400, #FBC47D); --orange: var(--vmc-color-orange-600, #ED8936);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  width: 100%; padding: 16px 16px 64px; box-sizing: border-box; display: grid; gap: 16px; background: #fff; font-family: var(--vmc-font-display); color: var(--ink); }
.sp *, .sp *::before, .sp *::after { box-sizing: border-box; }
.sp h1, .sp h2, .sp h3 { text-wrap: balance; }
.sp em { font-style: normal; }
.sp-vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.sp-kicker { margin: 0; font-size: 12px; line-height: 16px; font-weight: 700; letter-spacing: 0.02em; color: var(--peach); }

/* Hero */
.sp-hero { position: relative; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1fr) 340px; align-items: center; gap: 32px; min-height: 380px; padding: 40px;
  overflow: hidden; border-radius: 24px; color: #fff; box-shadow: 0 24px 48px -28px rgba(34,0,92,0.55);
  background: radial-gradient(60% 90% at 0% 100%, rgba(237,137,54,0.4), transparent 60%), radial-gradient(50% 70% at 85% 30%, rgba(132,96,229,0.55), transparent 70%), linear-gradient(120deg, #2E0F70 0%, #3B1782 55%, #4E22A9 100%); }
.sp-hero__copy { display: grid; justify-items: start; gap: 14px; }
.sp-hero h1 { margin: 0; font-size: clamp(34px, 4.4vw, 52px); line-height: 1.02; font-weight: 800; letter-spacing: -0.035em; }
.sp-hero h1 span, .sp-hero h1 em { display: block; }
.sp-hero h1 em { color: var(--peach); }
.sp-hero__lead { margin: 0; max-width: 44ch; font-size: 15px; line-height: 22px; font-weight: 500; color: #E8DDFF; }
.sp-hero__lead b { color: #fff; }
.sp-hero__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-top: 4px; }
.sp-hero__from { font-size: 14px; color: #E8DDFF; }
.sp-hero__from b { font-size: 18px; color: #fff; }

/* El pase: tarjeta de membresía de vidrio */
.sp-pass { display: grid; place-items: center; perspective: 900px; }
.sp-pass__card { position: relative; width: 100%; max-width: 320px; aspect-ratio: 1.586; display: grid; align-content: space-between; padding: 20px 22px; border-radius: 22px;
  color: #fff; overflow: hidden; transform: rotate(-4deg); animation: sp-in 500ms var(--ease);
  background: linear-gradient(135deg, rgba(255,255,255,0.28), rgba(255,255,255,0.06)), linear-gradient(135deg, #ED8936 0%, #8460E5 55%, #3B1782 100%);
  border: 1px solid rgba(255,255,255,0.45); box-shadow: 0 30px 60px -20px rgba(12,0,40,0.7), inset 0 1px 0 rgba(255,255,255,0.5); }
.sp-pass__card::after { content: ""; position: absolute; inset: -40% -10% auto auto; width: 70%; height: 120%; background: radial-gradient(closest-side, rgba(255,255,255,0.35), transparent); transform: rotate(25deg); pointer-events: none; }
.sp-pass__top { display: flex; align-items: center; justify-content: space-between; }
.sp-pass__top img { width: 72px; height: auto; }
.sp-pass__top span { padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 800; letter-spacing: 0.08em; color: var(--v700); background: #fff; }
.sp-pass__card strong { font-size: 28px; line-height: 1; font-weight: 800; letter-spacing: -0.03em; }
.sp-pass__card p { margin: 4px 0 0; font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.9); }
.sp-pass__card dl { display: flex; gap: 24px; margin: 0; }
.sp-pass__card dt { font-size: 10px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: rgba(255,255,255,0.75); }
.sp-pass__card dd { margin: 0; font-size: 16px; font-weight: 800; }
@keyframes sp-in { from { opacity: 0; transform: rotate(-4deg) translateY(10px); } to { opacity: 1; transform: rotate(-4deg); } }

/* Beneficios */
.sp-perks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; border-radius: 20px; border: 1px solid var(--line); background: #fff; }
.sp-perks li { display: flex; align-items: center; gap: 12px; padding: 16px 20px; min-width: 0; }
.sp-perks li + li { border-left: 1px solid var(--line); }
.sp-perks strong { display: block; font-size: 15px; line-height: 20px; font-weight: 800; color: var(--v700); }
.sp-perks span { display: block; font-size: 12px; line-height: 16px; color: var(--muted); }

/* Secciones */
.sp-sec { display: grid; gap: 24px; padding: 32px; border-radius: 24px; background: #fff; border: 1px solid var(--line); box-shadow: 0 12px 28px -24px rgba(59,23,130,0.35); scroll-margin-top: 80px; }
.sp-head { display: grid; gap: 6px; }
.sp-head--center { justify-items: center; text-align: center; }
.sp-head h2 { margin: 0; font-size: 32px; line-height: 1.1; font-weight: 800; letter-spacing: -0.035em; color: var(--v700); }
.sp-head h2 span { color: var(--v500); }
.sp-head p { margin: 0; font-size: 15px; line-height: 22px; color: var(--muted); }
.sp-head a { color: var(--v700); font-weight: 700; }

/* Planes + carrito */
.sp-plans__grid { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 20px; align-items: start; }
.sp-plans__list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 0; padding: 0; border: 0; min-width: 0; }
.sp-plan { position: relative; display: grid; gap: 10px; padding: 20px; border-radius: 18px; cursor: pointer; background: var(--lav); border: 1px solid var(--line);
  transition: border-color 200ms, box-shadow 240ms var(--ease), transform 240ms var(--ease), background-color 200ms; }
.sp-plan input { position: absolute; top: 20px; right: 20px; width: 22px; height: 22px; margin: 0; accent-color: var(--v700); }
.sp-plan:hover { transform: translateY(-2px); border-color: #CDBDF5; box-shadow: 0 16px 28px -22px rgba(59,23,130,0.55); }
.sp-plan:has(input:checked) { background: #fff; border-color: var(--v500); box-shadow: 0 0 0 1px var(--v500), 0 16px 28px -22px rgba(59,23,130,0.55); }
.sp-plan:has(input:focus-visible) { outline: 2px solid var(--v500); outline-offset: 3px; }
.sp-plan__tag { justify-self: start; margin: -4px 0 -2px; padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 800; color: #fff; background: var(--orange); }
.sp-plan__name { display: grid; font-size: 18px; line-height: 23px; font-weight: 800; color: var(--v700); }
.sp-plan__name small { font-size: 12px; line-height: 16px; font-weight: 600; color: var(--muted); }
.sp-plan__price { display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px; }
.sp-plan__price b { font-size: 32px; line-height: 36px; font-weight: 800; letter-spacing: -0.03em; color: var(--v700); }
.sp-plan__price small { font-size: 13px; font-weight: 700; color: var(--v500); }
.sp-plan__save { padding-top: 10px; border-top: 1px solid var(--line); font-size: 13px; line-height: 18px; font-weight: 700; color: #0B7A54; }
.sp-plan__save[data-none] { color: var(--muted); }
.sp-cart { position: sticky; top: 88px; display: grid; gap: 8px; padding: 22px; border-radius: 20px; color: #fff;
  background: radial-gradient(80% 60% at 100% 100%, rgba(237,137,54,0.35), transparent 60%), linear-gradient(160deg, #3B1782 0%, #2E0F70 100%); box-shadow: 0 24px 40px -24px rgba(34,0,92,0.7); }
.sp-cart__label { margin: 0; font-size: 11px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--peach); }
.sp-cart__name { margin: 0; font-size: 22px; line-height: 26px; font-weight: 800; letter-spacing: -0.02em; }
.sp-cart__text { margin: 0; font-size: 13px; line-height: 19px; color: #DCCFFF; }
.sp-cart dl { display: grid; gap: 10px; margin: 8px 0; padding: 14px 0 0; border-top: 1px solid rgba(255,255,255,0.18); }
.sp-cart dl div { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; }
.sp-cart dt { color: #DCCFFF; }
.sp-cart dd { margin: 0; font-weight: 700; }
.sp-cart__save { color: #7EE2B8; }
.sp-cart__total { padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.18); }
.sp-cart__total dt { font-size: 15px; font-weight: 700; color: #fff; }
.sp-cart__total dd { font-size: 26px; line-height: 30px; font-weight: 800; letter-spacing: -0.02em; }
.sp-cart .pvbtn { width: 100%; }
.sp-cart__note { margin: 4px 0 0; font-size: 12px; line-height: 17px; text-align: center; color: #DCCFFF; }

/* Pasos */
.sp-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 0; padding: 0; list-style: none; counter-reset: none; }
.sp-steps li { display: grid; align-content: start; gap: 6px; padding: 20px; border-radius: 18px; background: var(--lav); border: 1px solid var(--line); }
.sp-steps small { margin-top: 6px; font-size: 11px; font-weight: 800; color: var(--orange); }
.sp-steps strong { font-size: 17px; line-height: 22px; font-weight: 800; color: var(--v700); }
.sp-steps span { font-size: 13px; line-height: 19px; color: var(--muted); }

/* Sin / con */
.sp-vs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; max-width: 880px; width: 100%; justify-self: center; }
.sp-vs__col { display: grid; align-content: start; gap: 14px; padding: 24px; border-radius: 20px; }
.sp-vs__col h3 { margin: 0; font-size: 18px; line-height: 24px; font-weight: 800; }
.sp-vs__col ul { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; }
.sp-vs__col li { display: grid; grid-template-columns: 22px minmax(0, 1fr); gap: 10px; font-size: 14px; line-height: 21px; font-weight: 600; }
.sp-vs__col li::before { content: ""; width: 22px; height: 22px; border-radius: 50%; }
.sp-vs__col--sin { background: #F7F6FA; color: var(--muted); border: 1px solid #ECEAF2; }
.sp-vs__col--sin li::before { background: #D9D5E3 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 8h7' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") center / 14px no-repeat; }
.sp-vs__col--con { color: #fff; background: radial-gradient(90% 120% at 110% 120%, rgba(239,133,46,0.5) 0%, transparent 55%), linear-gradient(120deg, #32136F 0%, #4E22A9 60%, #7B4BE3 100%); }
.sp-vs__col--con li::before { background: var(--orange) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 8.2l2.3 2.3 4.7-5' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 16px no-repeat; }
.sp-vs__col--con .hib-glass { justify-self: start; height: 40px; margin-top: 4px; }

/* FAQ */
.sp-faq { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.6fr); align-items: start; gap: 32px; }
.sp-faq__list { display: grid; gap: 8px; }
.sp-faq details { border-radius: 14px; background: #fff; border: 1px solid var(--line); transition: background-color 240ms var(--ease), border-color 240ms var(--ease); }
.sp-faq details:hover { border-color: #CDBDF5; }
.sp-faq details[open] { background: var(--lav); border-color: #CDBDF5; }
.sp-faq summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 56px; padding: 0 14px 0 20px;
  cursor: pointer; list-style: none; font-size: 15px; line-height: 21px; font-weight: 700; color: var(--v700); border-radius: 14px; }
.sp-faq summary::-webkit-details-marker { display: none; }
.sp-faq summary:focus-visible { outline: 2px solid var(--v500); outline-offset: 2px; }
.sp-faq summary i { position: relative; flex: none; width: 26px; height: 26px; border-radius: 50%; background: #fff; border: 1px solid var(--line); }
.sp-faq summary i::before, .sp-faq summary i::after { content: ""; position: absolute; top: 50%; left: 50%; width: 10px; height: 2px; margin: -1px 0 0 -5px; border-radius: 2px; background: var(--v500); transition: transform 280ms var(--ease); }
.sp-faq summary i::after { transform: rotate(90deg); }
.sp-faq details[open] summary i { background: var(--v700); border-color: var(--v700); }
.sp-faq details[open] summary i::before, .sp-faq details[open] summary i::after { background: #fff; }
.sp-faq details[open] summary i::after { transform: rotate(0deg); }
.sp-faq details p { margin: 0; padding: 0 20px 18px; max-width: 70ch; font-size: 14px; line-height: 22px; color: var(--muted); }

.sp-dock { display: none; }

@media (max-width: 1279px) {
  .sp-plans__grid { grid-template-columns: minmax(0, 1fr) 280px; }
}
@media (max-width: 1023px) {
  .sp { padding: 14px 14px 104px; gap: 12px; }
  .sp-hero { grid-template-columns: minmax(0, 1fr); gap: 28px; min-height: 0; padding: 28px 20px; border-radius: 20px; }
  .sp-hero h1 { font-size: 36px; }
  .sp-hero__actions { width: 100%; }
  .sp-hero__actions .pvbtn { width: 100%; }
  .sp-pass__card { max-width: 300px; }
  .sp-perks { grid-template-columns: minmax(0, 1fr); }
  .sp-perks li { padding: 12px 16px; }
  .sp-perks li + li { border-left: 0; border-top: 1px solid var(--line); }
  .sp-sec { padding: 24px 16px; border-radius: 20px; gap: 20px; }
  .sp-head h2 { font-size: 26px; }
  .sp-plans__grid { grid-template-columns: minmax(0, 1fr); }
  .sp-plans__list { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .sp-plan { padding: 16px; gap: 8px; }
  .sp-plan input { top: 16px; right: 16px; }
  .sp-plan__price b { font-size: 26px; line-height: 30px; }
  .sp-cart { position: static; }
  .sp-steps { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .sp-steps li { grid-template-columns: 40px minmax(0, 1fr); column-gap: 14px; row-gap: 2px; padding: 14px; }
  .sp-steps li > svg, .sp-steps li > span:first-child { grid-row: 1 / span 3; }
  .sp-steps small { margin-top: 0; }
  .sp-vs { grid-template-columns: minmax(0, 1fr); }
  .sp-vs__col { padding: 20px; }
  .sp-vs__col--con .hib-glass { justify-self: stretch; justify-content: center; }
  .sp-faq { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .sp-faq summary { padding: 0 12px 0 16px; }
  .sp-faq details p { padding: 0 16px 16px; }
  .sp-dock { display: flex; align-items: center; justify-content: space-between; gap: 12px; position: fixed; left: 12px; right: 12px; bottom: max(12px, env(safe-area-inset-bottom)); z-index: 40;
    padding: 8px 8px 8px 20px; border-radius: 999px; background: rgba(255,255,255,0.9); border: 1px solid rgba(255,255,255,0.9); box-shadow: 0 18px 36px -16px rgba(34,0,92,0.45);
    -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
    transform: translateY(calc(100% + 24px)); opacity: 0; transition: transform 420ms var(--ease), opacity 240ms ease; }
  .sp-dock[data-on] { transform: none; opacity: 1; }
  .sp-dock span { display: grid; }
  .sp-dock small { font-size: 11px; font-weight: 700; color: var(--muted); }
  .sp-dock b { font-size: 20px; line-height: 24px; font-weight: 800; color: var(--v700); }
  .sp-dock .pvbtn { flex: none; white-space: nowrap; padding-inline: 28px; }
}
@media (prefers-reduced-motion: reduce) {
  .sp-dock, .sp-plan { transition: none; }
  .sp-pass__card { animation: none; }
}
`;

function BrandLogo() {
  return <img className={shell.brandLogo} src="/assets/brand/logo-voyager.svg" alt="VMC Subastas" />;
}

// Shell del Index (HomeIndexRebase) sin feed, banners laterales ni controles QA.
export default function SubasPassLanding(): JSX.Element {
  const [sidebarHeight, setSidebarHeight] = useState(900);
  const [collapsed, setCollapsed] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const resize = () => setSidebarHeight(Math.max(720, window.innerHeight));
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <>
      <div className={shell.desktopShell} data-collapsed={collapsed || undefined}>
        <Header width="100%" />
        <aside className={shell.sidebarRail} aria-label="Navegación de VMC">
          <Sidebar height={sidebarHeight} contentHeight={sidebarHeight} headerHeight={64} logo={<BrandLogo />}
            collapsed={collapsed} onCollapsedChange={setCollapsed} />
        </aside>
        <main className={shell.mainColumn}><PassBody id="d" /></main>
      </div>
      <div className={shell.mobileShell}>
        <SidebarMobile open={menuOpen} onOpenChange={setMenuOpen}>
          <Header width="100%" logo={
            <div className={shell.mobileBrand}>
              <SidebarMenuButton onClick={() => setMenuOpen(true)} expanded={menuOpen} />
              <img className={shell.mobileLogo} src="/assets/brand/logo-voyager.svg" alt="VMC Subastas" />
            </div>
          } />
          <PassBody id="m" />
        </SidebarMobile>
      </div>
    </>
  );
}
