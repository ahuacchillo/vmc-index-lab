import type { JSX, ReactNode } from "react";

// Logos de «Vendo Mis Cosas» (14/12, ronda 3): 4 conceptos generados en Google Flow (Nano Banana 3), recortados de la
// imagen. Se muestran en grande, en la cabecera de tienda del index (casilla 56 × 44, como Autoplan) y como avatar de
// VMC ahora. ponytail: PNG de 184 px recortado de una captura; el elegido se redibuja en SVG para que quede nítido.
const OPTIONS = [
  { id: "1", name: "Cinta VM", why: "La V y la M en una sola cinta continua, de cian a naranja. La más «marca»: se reconoce aun en chico." },
  { id: "2", name: "Objetos", why: "Audífonos, lámpara y zapatilla en una sola figura: «cosas» variadas. Muy ilustrativa; en chico pierde detalle." },
  { id: "3", name: "Etiqueta sonriente", why: "Una etiqueta de precio que también es globo de chat: aquí recibes propuestas. La de más personalidad." },
  { id: "4", name: "Caja con chispa", why: "La caja que se abre con un destello: lo que ya no usas sale a la venta. Clara y amable." },
];
const src = (id: string) => `/demo/marcas/flow/vmc-${id}.png`;
// La captura trae una orilla lavanda en las esquinas: el recorte redondeado la oculta.
const Icon = ({ id, size, round = "22%" }: { id: string; size: number; round?: string }) => (
  <span style={{ display: "block", width: size, height: size, borderRadius: round, overflow: "hidden", flex: "none" }}>
    <img src={src(id)} alt="" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.06)" }} />
  </span>
);

function Header({ logo }: { logo: ReactNode }): JSX.Element {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, height: 68, padding: "0 20px", background: "#fff", borderRadius: 16, boxShadow: "rgba(0,0,0,0.05) 0 2px 10px" }}>
      <span style={{ flex: "none", display: "grid", placeItems: "center", width: 56, height: 44, padding: "6px 8px", boxSizing: "border-box", borderRadius: 8, border: "1px solid #e8ddff", background: "#fff" }}>{logo}</span>
      <div style={{ display: "grid", gap: 2, minWidth: 0 }}>
        <b style={{ fontSize: 16, lineHeight: "20px", color: "#3b1782", whiteSpace: "nowrap" }}>Vendo Mis Cosas</b>
        <span style={{ fontSize: 12, color: "#6B6878" }}>8 artículos</span>
      </div>
    </div>
  );
}

export default function LogosVendoPage(): JSX.Element {
  return (
    <main style={{ minHeight: "100vh", padding: "32px 20px 48px", background: "#F6F4FB", fontFamily: "var(--vmc-font-display, 'Plus Jakarta Sans', sans-serif)", color: "#191C1C" }}>
      <div style={{ maxWidth: 1040, margin: "0 auto", display: "grid", gap: 20 }}>
        <header>
          <h1 style={{ margin: 0, fontSize: 24, color: "#3B1782" }}>Logos · Vendo Mis Cosas</h1>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#5B5870" }}>Cuatro conceptos generados en Google Flow. Cada uno en grande, en la cabecera de tienda del index (como Autoplan) y como avatar de VMC ahora.</p>
        </header>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(440px, 1fr))", gap: 16 }}>
          {OPTIONS.map(({ id, name, why }) => (
            <section key={id} style={{ display: "grid", gap: 14, padding: 20, background: "#fff", borderRadius: 20, border: "1px solid #ECE6FB" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <Icon id={id} size={120} />
                <div style={{ display: "grid", gap: 6 }}>
                  <h2 style={{ margin: 0, fontSize: 18, color: "#3B1782" }}>{id} · {name}</h2>
                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.45, color: "#5B5870" }}>{why}</p>
                  <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#6B6878" }}><Icon id={id} size={32} round="50%" />Avatar en VMC ahora</span>
                </div>
              </div>
              <div style={{ padding: 12, borderRadius: 16, background: "#F6F4FB" }}><Header logo={<Icon id={id} size={32} round="7px" />} /></div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
