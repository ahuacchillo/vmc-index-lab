import type { JSX, ReactNode } from "react";

// Logos de «Vendo Mis Cosas» y «Vendo Mi Carro» (14/12, ronda 2): ficha de color con la marca en blanco, como la de
// Autoplan en la cabecera de tienda (casilla 56 × 44). Cuatro direcciones tomadas de tendencias 2025–26:
// trazo continuo (refresh de Vinted), comercio circular (hilo de ThredUp), geometría libre y tipografía retro.
// Cosas lleva el cian de «Recibe ofertas»; Carro, el naranja Concorde #ED8936. Retícula de 48 px.
const CY = "#00D2D3", OR = "#ED8936", V2 = "#3B1782";
type P = { carro?: boolean };
const Tile = ({ id, from, to, children }: { id: string; from: string; to: string; children: ReactNode }) => (
  <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden>
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
      <clipPath id={`${id}-c`}><rect width="48" height="48" rx="10" /></clipPath></defs>
    <g clipPath={`url(#${id}-c)`}><rect width="48" height="48" fill={`url(#${id})`} />{children}</g>
  </svg>
);
const W = { fill: "none", stroke: "#fff", strokeLinecap: "round", strokeLinejoin: "round" } as const;

// 1 · Un trazo: una sola línea escribe la «V» de Vendo y sigue de largo para enlazar el artículo (el punto), como el
// lazo que «rodea lo que vendes». Carro: el lazo enlaza una rueda.
function Trazo({ carro }: P): JSX.Element {
  return (
    <Tile id={carro ? "t1c" : "t1"} from="#8A5CF0" to={V2}>
      <path d="M8 12.5L16.5 34 25 12.5C28 6.5 41.5 8 41.5 21.5 41.5 32 30.5 35.5 27.5 29.5 25.5 25.5 29.5 20 34.5 22.5" {...W} strokeWidth={3.4} />
      {carro
        ? <><circle cx="33" cy="25" r="4.6" fill="none" stroke={OR} strokeWidth={2.6} /><circle cx="33" cy="25" r="1.4" fill={OR} /></>
        : <circle cx="33" cy="25" r="3.6" fill={CY} />}
    </Tile>
  );
}

// 2 · Circular: dos flechas que se persiguen (lo que ya no usas vuelve a circular) y la etiqueta al centro.
function Circular({ carro }: P): JSX.Element {
  return (
    <Tile id={carro ? "t2c" : "t2"} from={carro ? "#F6A55E" : "#19E0E1"} to={carro ? "#D9631A" : "#00868A"}>
      <path d="M11 22.5A13.5 13.5 0 0 1 34.5 14.5M37 25.5A13.5 13.5 0 0 1 13.5 33.5" {...W} strokeWidth={3.4} />
      <path d="M35.5 8.5v6.5h-6.5M12.5 39.5V33h6.5" {...W} strokeWidth={3.4} />
      <path d="M24.6 17.5h4.9a2 2 0 0 1 2 2v4.9a2 2 0 0 1-.6 1.4l-6.4 6.4a2 2 0 0 1-2.8 0l-4.9-4.9a2 2 0 0 1 0-2.8l6.4-6.4a2 2 0 0 1 1.4-.6z" fill="#fff" />
      <circle cx="27.6" cy="21.4" r="1.6" fill={carro ? "#D9631A" : "#00868A"} />
    </Tile>
  );
}

// 3 · Collage: geometría libre y asimétrica (tendencia maximalista), cada forma un objeto distinto; la de adelante dice qué se vende.
function Collage({ carro }: P): JSX.Element {
  return (
    <Tile id={carro ? "t3c" : "t3"} from="#4A1FA8" to="#2A0E66">
      <circle cx="2" cy="48" r="21" fill={carro ? OR : CY} />
      <circle cx="35" cy="13" r="7.5" fill={carro ? CY : OR} />
      <path d="M40 30l6 10H34z" fill="#B9A3FF" />
      {carro
        ? <><circle cx="21" cy="25" r="9.5" fill="#fff" /><circle cx="21" cy="25" r="3.6" fill="#4A1FA8" /></>
        : <rect x="13" y="16" width="17" height="17" rx="4.5" fill="#fff" transform="rotate(-12 21.5 24.5)" />}
    </Tile>
  );
}

// 4 · Burbuja retro: la «v» en una burbuja de chat (aquí recibes propuestas), trazo grueso y redondeado de los 70.
function Burbuja({ carro }: P): JSX.Element {
  return (
    <Tile id={carro ? "t4c" : "t4"} from={carro ? "#F6A55E" : "#8A5CF0"} to={carro ? "#D9631A" : V2}>
      <path d="M14 9h20a9 9 0 0 1 9 9v8a9 9 0 0 1-9 9h-9l-8 6.5V35h-3a9 9 0 0 1-9-9v-8a9 9 0 0 1 9-9z" fill="#fff" />
      <path d="M15.5 16.5l8.5 13 8.5-13" fill="none" stroke={carro ? "#D9631A" : V2} strokeWidth={5.2} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="38.5" cy="10" r="4.5" fill={carro ? V2 : CY} stroke="#fff" strokeWidth={2} />
    </Tile>
  );
}

const OPTIONS: { id: string; name: string; why: string; Logo: (p: P) => JSX.Element }[] = [
  { id: "1", name: "Un trazo", why: "Una sola línea escribe la V y enlaza el artículo. Tendencia: trazo continuo, como el refresh de Vinted (la línea que rodea lo que vendes y une a quien compra y vende).", Logo: Trazo },
  { id: "2", name: "Circular", why: "Lo que ya no usas vuelve a circular: dos flechas alrededor de la etiqueta. Tendencia: comercio circular, como el nuevo hilo de ThredUp (2025).", Logo: Circular },
  { id: "3", name: "Collage", why: "Formas libres y asimétricas, cada una un objeto distinto: «cosas» variadas. Tendencia: geometría libre y maximalismo controlado.", Logo: Collage },
  { id: "4", name: "Burbuja retro", why: "La v gruesa y redondeada dentro de un globo de chat: aquí recibes propuestas. Tendencia: tipografía retro de los 70 y marcas con voz.", Logo: Burbuja },
];
const BRANDS = [{ name: "Vendo Mis Cosas", sub: "8 artículos", carro: false }, { name: "Vendo Mi Carro", sub: "12 oportunidades", carro: true }];

// Cabecera de tienda del index (como la de Autoplan): casilla 56 × 44 con borde y la ficha adentro.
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
      <div style={{ maxWidth: 1040, margin: "0 auto", display: "grid", gap: 20 }}>
        <header>
          <h1 style={{ margin: 0, fontSize: 24, color: "#3B1782" }}>Logos · Vendo Mis Cosas y Vendo Mi Carro</h1>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#5B5870" }}>Cuatro direcciones, cada una en pareja: en grande, en la cabecera de tienda del index (como Autoplan) y como avatar de VMC ahora.</p>
        </header>
        {OPTIONS.map(({ id, name, why, Logo }) => (
          <section key={id} style={{ display: "grid", gap: 14, padding: 20, background: "#fff", borderRadius: 20, border: "1px solid #ECE6FB" }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 18, color: "#3B1782" }}>{id} · {name}</h2>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: "#5B5870", maxWidth: 760 }}>{why}</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
              {BRANDS.map((b) => (
                <div key={b.name} style={{ display: "grid", gap: 12, padding: 16, borderRadius: 16, background: "#F6F4FB" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ width: 104, height: 104 }}><Logo carro={b.carro} /></span>
                    <span style={{ width: 40, height: 40, borderRadius: "50%", overflow: "hidden", flex: "none" }}><Logo carro={b.carro} /></span>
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
