import type { JSX, ReactNode } from "react";

// Logos de «Vendo Mis Cosas» (14/12, ronda 3): 4 conceptos generados en Google Flow (Nano Banana 3), recortados de la
// imagen. Se muestran en grande, en la cabecera de tienda del index (casilla 56 × 44, como Autoplan) y como avatar de
// VMC ahora. ponytail: PNG de 184 px recortado de una captura; el elegido se redibuja en SVG para que quede nítido.
// Ronda 2, tras el comentario de Julio («muy moderno, algo más VMC, mucho color; white no más lo de adentro»):
// el mismo violeta VMC en todas y el símbolo solo en blanco.
// Ronda 4: Julio eligió «Caja abierta + etiqueta», pidió menos sombras.
const FLAT_OPTIONS = [
  { id: "d-caja-plana", name: "Caja abierta · plana", why: "La misma composición, sin sombras ni degradé: violeta liso, blanco y lavanda en las caras interiores." },
  { id: "d-caja-simple", name: "Caja abierta · más simple", why: "Caja un poco más robusta y con menos líneas; la etiqueta en lavanda." },
  { id: "d-caja-gruesa", name: "Caja abierta · trazo grueso", why: "Líneas más gruesas para que se lea a 32 px en la cabecera y el avatar." },
  { id: "d-caja-blanca", name: "Caja abierta · solo blanco", why: "Sin lavanda: violeta y blanco puro, lo más sobrio." },
];
// Su par para Vendo Mi Carro, mismo orden y tratamiento.
const CARRO_OPTIONS = [
  { id: "d-carro-plana", name: "Vendo Mi Carro · plana", why: "Par de la 1: auto con la misma etiqueta, lavanda en ventanas y etiqueta." },
  { id: "d-carro-simple", name: "Vendo Mi Carro · más simple", why: "Par de la 2." },
  { id: "d-carro-gruesa", name: "Vendo Mi Carro · trazo grueso", why: "Par de la 3." },
  { id: "d-carro-blanca", name: "Vendo Mi Carro · solo blanco", why: "Par de la 4." },
];
// Ronda 3 («muy simple»): mismo violeta y blanco, con degradé, profundidad y un acento lavanda.
const RICH_OPTIONS = [
  { id: "c-etiqueta-caja", name: "Etiqueta + caja", why: "La etiqueta de precio con la caja de lo que vendes: dice «vendo mis cosas» sin texto." },
  { id: "c-caja-flecha", name: "Caja que sube", why: "La etiqueta envuelve la caja y una flecha hacia arriba: lo que ya no usas sale a la venta." },
  { id: "c-caja-abierta", name: "Caja abierta + etiqueta", why: "La caja de mudanza abierta con la etiqueta colgando de la tapa: vaciar la casa y vender." },
  { id: "c-etiqueta-check", name: "Etiquetas + check", why: "Dos etiquetas con un check: vendido. La silueta más simple, se lee perfecto a 32 px." },
  { id: "c-caja-globo", name: "Caja + propuesta", why: "La caja con un globo encima: publicas tu artículo y recibes propuestas." },
];
const VMC_OPTIONS = [
  { id: "b-etiqueta", name: "Etiqueta (línea)", why: "La etiqueta de precio en trazo blanco: lo más directo para «esto está a la venta». Liviana y limpia." },
  { id: "b-etiqueta-solida", name: "Etiqueta (sólida)", why: "La misma etiqueta rellena: más peso, se lee mejor a 32 px junto a logos como el de Autoplan." },
  { id: "b-vc", name: "Monograma VC", why: "La V y la C de Vendo Mis Cosas, que además son las letras de VMC. La más «marca»." },
  { id: "b-caja", name: "Caja abierta", why: "Lo que ya no usas sale de la caja. Clara, aunque más genérica." },
  { id: "b-martillo", name: "Martillo + etiqueta (línea)", why: "El martillo de subasta cruzado con la etiqueta: une Vendo Mis Cosas con el ADN de subastas de VMC." },
  { id: "b-martillo-solido", name: "Martillo + etiqueta (sólido)", why: "La misma idea en relleno: más contundente en tamaño chico." },
];
const OPTIONS = [
  { id: "1", name: "Cinta VM", why: "La V y la M en una sola cinta continua, de cian a naranja. La más «marca»: se reconoce aun en chico." },
  { id: "2", name: "Objetos", why: "Audífonos, lámpara y zapatilla en una sola figura: «cosas» variadas. Muy ilustrativa; en chico pierde detalle." },
  { id: "3", name: "Etiqueta sonriente", why: "Una etiqueta de precio que también es globo de chat: aquí recibes propuestas. La de más personalidad." },
  { id: "4", name: "Caja con chispa", why: "La caja que se abre con un destello: lo que ya no usas sale a la venta. Clara y amable." },
];
const src = (id: string) => `/demo/marcas/flow/${/^[bcd]-/.test(id) ? id : `vmc-${id}`}.png`;
// La captura trae una orilla lavanda en las esquinas: el recorte redondeado la oculta.
const Icon = ({ id, size, round = "22%" }: { id: string; size: number; round?: string }) => (
  <span style={{ display: "block", width: size, height: size, borderRadius: round, overflow: "hidden", flex: "none" }}>
    <img src={src(id)} alt="" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.06)" }} />
  </span>
);

function Header({ logo, carro = false }: { logo: ReactNode; carro?: boolean }): JSX.Element {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, height: 68, padding: "0 20px", background: "#fff", borderRadius: 16, boxShadow: "rgba(0,0,0,0.05) 0 2px 10px" }}>
      <span style={{ flex: "none", display: "grid", placeItems: "center", width: 56, height: 44, padding: "6px 8px", boxSizing: "border-box", borderRadius: 8, border: "1px solid #e8ddff", background: "#fff" }}>{logo}</span>
      <div style={{ display: "grid", gap: 2, minWidth: 0 }}>
        <b style={{ fontSize: 16, lineHeight: "20px", color: "#3b1782", whiteSpace: "nowrap" }}>{carro ? "Vendo Mi Carro" : "Vendo Mis Cosas"}</b>
        <span style={{ fontSize: 12, color: "#6B6878" }}>{carro ? "5 autos" : "8 artículos"}</span>
      </div>
    </div>
  );
}

function Grid({ list }: { list: { id: string; name: string; why: string }[] }): JSX.Element {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(440px, 1fr))", gap: 16 }}>
      {list.map(({ id, name, why }, i) => (
        <section key={id} style={{ display: "grid", gap: 14, padding: 20, background: "#fff", borderRadius: 20, border: "1px solid #ECE6FB" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Icon id={id} size={120} />
            <div style={{ display: "grid", gap: 6 }}>
              <h3 style={{ margin: 0, fontSize: 17, color: "#3B1782" }}>{i + 1} · {name}</h3>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.45, color: "#5B5870" }}>{why}</p>
              <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#6B6878" }}><Icon id={id} size={32} round="50%" />Avatar en VMC ahora</span>
            </div>
          </div>
          <div style={{ padding: 12, borderRadius: 16, background: "#F6F4FB" }}><Header logo={<Icon id={id} size={32} round="7px" />} carro={id.includes("carro")} /></div>
        </section>
      ))}
    </div>
  );
}

export default function LogosVendoPage(): JSX.Element {
  return (
    <main style={{ minHeight: "100vh", padding: "32px 20px 48px", background: "#F6F4FB", fontFamily: "var(--vmc-font-display, 'Plus Jakarta Sans', sans-serif)", color: "#191C1C" }}>
      <div style={{ maxWidth: 1040, margin: "0 auto", display: "grid", gap: 20 }}>
        <header>
          <h1 style={{ margin: 0, fontSize: 24, color: "#3B1782" }}>Logos · Vendo Mis Cosas</h1>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#5B5870" }}>Generados en Google Flow. Cada uno en grande, en la cabecera de tienda del index (como Autoplan) y como avatar de VMC ahora.</p>
        </header>
        <h2 style={{ margin: "8px 0 0", fontSize: 18, color: "#3B1782" }}>Ronda 4 · Caja abierta + etiqueta, con menos sombra</h2>
        <Grid list={FLAT_OPTIONS} />
        <h2 style={{ margin: "16px 0 0", fontSize: 18, color: "#3B1782" }}>Ronda 4 · su par para Vendo Mi Carro</h2>
        <Grid list={CARRO_OPTIONS} />
        <h2 style={{ margin: "16px 0 0", fontSize: 18, color: "#3B1782" }}>Ronda 3 · violeta y blanco, con más detalle</h2>
        <Grid list={RICH_OPTIONS} />
        <h2 style={{ margin: "16px 0 0", fontSize: 18, color: "#3B1782" }}>Ronda 2 · estilo VMC: violeta y símbolo solo en blanco</h2>
        <Grid list={VMC_OPTIONS} />
        <h2 style={{ margin: "16px 0 0", fontSize: 18, color: "#8A87A0" }}>Ronda 1 · descartada (muy moderna, mucho color)</h2>
        <Grid list={OPTIONS} />
      </div>
    </main>
  );
}
