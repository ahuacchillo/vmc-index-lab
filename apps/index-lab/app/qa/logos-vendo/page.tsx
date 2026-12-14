import type { JSX, ReactNode } from "react";

// Propuestas de isotipo para «Vendo Mis Cosas» y «Vendo Mi Carro» (14/12): el logo que va en la cabecera de tienda del
// index (casilla de 56 × 44, como Autoplan o Mapfre) y como avatar en VMC ahora. Dos direcciones, cada una en pareja.
// Cosas lleva el cian de «Recibe ofertas»; Carro, el naranja Concorde #ED8936. Retícula de 48 px.
const V1 = "#8460E5", V2 = "#3B1782", CY = "#00D2D3", OR = "#ED8936";
const Grad = ({ id }: { id: string }) => (
  <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={V1} /><stop offset="1" stopColor={V2} /></linearGradient></defs>
);
const S = { fill: "none", stroke: "#fff", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// A · Etiqueta: lo que se vende lleva etiqueta. Misma forma para las dos; adentro, la caja o el auto.
function Etiqueta({ carro }: { carro?: boolean }): JSX.Element {
  const id = carro ? "ga-car" : "ga-cos";
  return (
    <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden>
      <Grad id={id} />
      <path d="M26.5 4H40a4 4 0 0 1 4 4v13.5a4 4 0 0 1-1.2 2.8L24.3 42.8a4 4 0 0 1-5.6 0L5.2 29.3a4 4 0 0 1 0-5.6L23.7 5.2A4 4 0 0 1 26.5 4z" fill={`url(#${id})`} />
      <circle cx="35.5" cy="12.5" r="3.6" fill={carro ? OR : CY} />
      {carro
        ? <g {...S} strokeWidth={2.3}><path d="M12.5 30.5h17.5M15 30.5l2-4.5h7l2.6 4.5" /><circle cx="16.5" cy="31.5" r="1.6" fill="#fff" /><circle cx="26" cy="31.5" r="1.6" fill="#fff" /></g>
        : <g {...S} strokeWidth={2.3}><path d="M20.5 19.5l6 3.2-6 3.2-6-3.2z M14.5 22.7v6.6l6 3.2 6-3.2v-6.6 M20.5 25.9v6.6" /></g>}
    </svg>
  );
}

// B · Monograma: la «V» de Vendo en una pastilla violeta; el punto de color dice qué se vende (sin texto chico).
function Monograma({ carro }: { carro?: boolean }): JSX.Element {
  const id = carro ? "gb-car" : "gb-cos";
  return (
    <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden>
      <Grad id={id} />
      <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#${id})`} />
      <path d="M13 14l11 21 11-21" {...S} strokeWidth={5} />
      {carro
        ? <><circle cx="36.5" cy="34.5" r="6" fill={OR} /><circle cx="36.5" cy="34.5" r="2.2" fill="#fff" /></>
        : <rect x="31" y="29" width="11" height="11" rx="3" fill={CY} transform="rotate(12 36.5 34.5)" />}
    </svg>
  );
}

const OPTIONS: { id: string; name: string; why: string; Logo: (p: { carro?: boolean }) => JSX.Element }[] = [
  { id: "A", name: "Etiqueta", why: "Se lee «esto está a la venta» a primera vista. La forma es la marca; el contenido cambia (caja / auto).", Logo: Etiqueta },
  { id: "B", name: "Monograma V", why: "El más simple y escalable: la V de Vendo, y un acento de color que separa Cosas (cian) de Carro (naranja).", Logo: Monograma },
];
const BRANDS = [{ name: "Vendo Mis Cosas", sub: "8 artículos", carro: false }, { name: "Vendo Mi Carro", sub: "12 oportunidades", carro: true }];

function Header({ logo, name, sub }: { logo: ReactNode; name: string; sub: string }): JSX.Element {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, height: 68, padding: "0 20px", background: "#fff", borderRadius: 16, boxShadow: "rgba(0,0,0,0.05) 0 2px 10px" }}>
      <span style={{ flex: "none", display: "grid", placeItems: "center", width: 56, height: 44, padding: "6px 8px", boxSizing: "border-box", borderRadius: 8, border: "1px solid #e8ddff", background: "#fff" }}>
        <span style={{ display: "block", width: 32, height: 32 }}>{logo}</span>
      </span>
      <div style={{ display: "grid", gap: 2, minWidth: 0 }}>
        <b style={{ fontSize: 16, lineHeight: "20px", color: "#3b1782", whiteSpace: "nowrap" }}>{name}</b>
        <span style={{ fontSize: 12, color: "#6B6878" }}>{sub}</span>
      </div>
    </div>
  );
}

export default function LogosVendoPage(): JSX.Element {
  return (
    <main style={{ minHeight: "100vh", padding: "32px 20px 48px", background: "#F6F4FB", fontFamily: "var(--vmc-font-display, 'Plus Jakarta Sans', sans-serif)", color: "#191C1C" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", display: "grid", gap: 20 }}>
        <header>
          <h1 style={{ margin: 0, fontSize: 24, color: "#3B1782" }}>Logos · Vendo Mis Cosas y Vendo Mi Carro</h1>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#5B5870" }}>Dos direcciones de isotipo, cada una en pareja. Se muestran grandes, en la cabecera de tienda del index (56 × 44) y como avatar de VMC ahora (40 px).</p>
        </header>
        {OPTIONS.map(({ id, name, why, Logo }) => (
          <section key={id} style={{ display: "grid", gap: 14, padding: 20, background: "#fff", borderRadius: 20, border: "1px solid #ECE6FB" }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 18, color: "#3B1782" }}>{id} · {name}</h2>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: "#5B5870" }}>{why}</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              {BRANDS.map((b) => (
                <div key={b.name} style={{ display: "grid", gap: 12, padding: 16, borderRadius: 16, background: "#F6F4FB" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ width: 96, height: 96 }}><Logo carro={b.carro} /></span>
                    <span style={{ width: 40, height: 40, borderRadius: "50%", overflow: "hidden", display: "grid", placeItems: "center", background: "#fff", border: "1px solid #ECE6FB" }}>
                      <span style={{ width: 28, height: 28 }}><Logo carro={b.carro} /></span>
                    </span>
                    <b style={{ fontSize: 15, color: "#3B1782" }}>{b.name}</b>
                  </div>
                  <Header logo={<Logo carro={b.carro} />} name={b.name} sub={b.sub} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
