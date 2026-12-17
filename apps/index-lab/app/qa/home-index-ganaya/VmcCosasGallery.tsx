import type { JSX } from "react";
import { ProfileButton } from "@vmc/concorde-adapter";
import { Clike } from "./LotCards";
import GanaYaBadge, { GANAYA_BADGE_CSS } from "./GanaYaBadge";

/** «Vendo Mis Cosas» tal como está en vmcsubastas.com (17/12/2026): destacado grande + listado, con sus 6 ofertas reales.
 *  Marcado y CSS copiados del home en vivo (section.offer-gallery); fotos bajadas a /demo/vendo-mis-cosas/vmc/.
 *  Like y «Ver todo el lote» usan los de Concorde que ya tiene el index.
 *  Cambios sobre producción, solo para Ganá Ya:
 *  - Badge «Ganá Ya» sobre la foto (abajo a la izquierda), separado de las pills de arriba: arriba ya no cabe
 *    («Destacado» + «Recibe propuestas» ya se cortan bajo el corazón en la tarjeta de 292 px).
 *  - Las pills del destacado dejan libre el corazón y bajan a una segunda línea si no caben. */
// ponytail: qué ofertas tienen Ganá Ya es de muestra (4 de 6) para ver las dos variantes; luego vendrá del API.
const OFFERS = [
  { id: 64071, name: "Razer Kishi V2 iPhone", city: "Lima", close: "Mar. 22 07:16 p. m.", photos: 5, ganaya: true },
  { id: 64112, name: "Frigobar Electrolux 92L", city: "Urubamba", close: "Mar. 29 11:12 a. m.", ganaya: true },
  { id: 64113, name: "iPhone 16 plus", city: "Lima", close: "Mar. 29 11:31 a. m.", ganaya: true },
  { id: 64114, name: "Cava de Vinos Whirlpool WZC12A para 12 Botellas", city: "Urubamba", close: "Mar. 29 12:20 p. m.", ganaya: false },
  { id: 64117, name: "Apple AirPods Pro 2da Generación (A2698) + Case de Tips Nuevos + Funda Ringke", city: "Urubamba", close: "Mar. 29 01:44 p. m.", ganaya: true },
  { id: 64122, name: "VENTA DE LAPTOP, PCS, MONITORES Y ACCESORIOS", city: "Lima", close: "Mié. 30 11:22 a. m.", ganaya: false },
];
const CSS = `
.offer-gallery{box-sizing:border-box;width:100%;font-family:var(--vmc-font-display), "Plus Jakarta Sans", sans-serif;background:#fff;border-radius:16px;flex-direction:column;gap:16px;padding-bottom:16px;display:flex;overflow:hidden;box-shadow:0 0 16px 4px #00000012;container-type:inline-size}
.offer-gallery__head{box-sizing:border-box;border-bottom:1px solid #e8ddff;flex:none;justify-content:space-between;align-items:center;gap:16px;height:68px;padding:0 24px;display:flex}
.offer-gallery__brand{flex:1;align-items:center;gap:14px;min-width:0;display:flex;overflow:hidden}
.offer-gallery__identity{min-width:0;overflow:hidden}
.offer-gallery__mark{color:#3b1782;background:#fff;border:1px solid #e8ddff;border-radius:8px;flex:none;place-items:center;width:56px;height:44px;font-size:14px;font-weight:800;display:grid;overflow:hidden}
.offer-gallery__logo{object-fit:contain;width:48px;height:32px;display:block}
.offer-gallery__brand h2{color:#3b1782;letter-spacing:-.01em;text-overflow:ellipsis;text-transform:capitalize;white-space:nowrap;margin:0;font-size:16px;font-weight:700;line-height:20px;overflow:hidden}
.offer-gallery__brand p{color:#6b6878;text-overflow:ellipsis;white-space:nowrap;margin:0;font-size:12px;line-height:16.8px;overflow:hidden}
.offer-gallery__body{grid-template-columns:minmax(0,292px) minmax(0,1fr);align-items:stretch;gap:20px;min-width:0;padding:0 16px;display:grid}
.offer-gallery__body--solo{grid-template-columns:minmax(0,292px)}
.offer-gallery__list{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;min-width:0;margin:0;padding:0;list-style:none;display:grid}
.offer-gallery__list--single{grid-template-columns:minmax(0,1fr)}
.offer-featured{background:#fff;border:1px solid #e9e3ff;border-radius:16px;flex-direction:column;height:100%;min-height:360px;display:flex;position:relative;overflow:hidden}
.offer-featured__hit,.offer-row__hit{z-index:1;position:absolute;inset:0}
.offer-featured__media{background:#f3effd;border-bottom-right-radius:100% 44px;flex:1;min-height:160px;position:relative;overflow:hidden}
.offer-featured__media img{object-fit:cover}
.offer-featured__pills{z-index:2;gap:4px;display:flex;position:absolute;top:8px;left:8px}
.offer-pill svg{flex:none;width:10px;height:10px}
.offer-pill{color:#fff;letter-spacing:.07em;text-transform:uppercase;white-space:nowrap;border-radius:999px;justify-self:start;align-items:center;gap:5px;width:max-content;max-width:100%;height:18px;padding:0 8px 0 6px;font-size:9px;font-weight:700;line-height:1;display:inline-flex;box-shadow:0 2px 6px #0000002e}
.offer-pill--featured{background:linear-gradient(135deg,#8460e5 0%,#3b1782 100%)}
.offer-pill--live{background:linear-gradient(135deg,#ff9639 0%,#ef852e 40%,#be3d00 100%)}
.offer-pill--negotiable{background:linear-gradient(110deg,#00a9b0 0%,#3f7fd0 45%,#6a35d6 100%)}
.offer-pill--upcoming{background:linear-gradient(135deg,#8460e5 0%,#3b1782 100%)}
.offer-pill--terminated{color:#5b5b66;background:#ececf1}
.offer-featured__like,.offer-row__like{z-index:2;position:absolute}
.offer-featured__like{top:8px;right:8px}
.offer-featured__count{z-index:2;color:#fff;background:#10003099;border-radius:6px;align-items:center;gap:4px;height:20px;padding:0 7px;font-size:10px;font-weight:700;line-height:1;display:inline-flex;position:absolute;bottom:8px;left:8px}
.offer-featured__body{flex-direction:column;flex:none;gap:8px;padding:10px 10px 16px;display:flex}
.offer-featured__name{color:#1b1442;text-overflow:ellipsis;white-space:nowrap;margin:0;font-size:16px;font-weight:800;line-height:1.15;overflow:hidden}
.offer-featured__year{color:#6b6880;margin:2px 0 0;font-size:11px;line-height:1.2}
.offer-featured__chips{flex-wrap:nowrap;gap:4px;display:flex}
.offer-featured__chip{color:#3f3f4a;white-space:nowrap;border:1px solid #e3e1ec;border-radius:8px;align-items:center;gap:3px;padding:4px 5px;font-size:10px;line-height:1;display:inline-flex}
.offer-featured__chip svg,.offer-featured__stats svg,.offer-featured__time svg{flex:none}
.offer-featured__stats{color:#3f3f4a;white-space:nowrap;grid-template-columns:1fr 1fr;gap:4px;font-size:11px;line-height:1.2;display:grid}
.offer-featured__stats span,.offer-featured__time{align-items:center;gap:4px;display:flex}
.offer-featured__meta,.offer-featured__time{color:#3f3f4a;margin:0;font-size:11px;font-weight:400;line-height:1.2}
.offer-featured__price{align-items:center;gap:8px;margin-top:4px;display:flex}
.offer-featured__price img{width:28px;height:30px}
.offer-featured__price small{color:#6b6880;font-size:11px;font-weight:400;line-height:1.2;display:block}
.offer-featured__price b{color:#4c1ebc;white-space:nowrap;font-size:18px;font-weight:800;line-height:1.1;display:block}
.offer-featured__offer{color:#00777a;align-items:center;gap:6px;margin-top:0;font-size:14px;font-weight:800;display:inline-flex}
.offer-featured__bar{background:linear-gradient(90deg,#ff9639,#ef6a1c);height:6px}
.offer-featured--negotiable .offer-featured__bar{background:linear-gradient(110deg,#00a9b0 0%,#3f7fd0 45%,#6a35d6 100%)}
.offer-featured--upcoming .offer-featured__bar{background:linear-gradient(90deg,#8460e5,#3b1782)}
.offer-featured--terminated .offer-featured__bar{background:#e1e3e2}
.offer-row{border-bottom:1px solid #efedf5;grid-template-columns:84px minmax(0,1fr);align-items:start;gap:12px;padding:10px 0;display:grid;position:relative}
.offer-gallery__list>li:nth-child(-n+2) .offer-row{padding-top:0}
.offer-gallery__list>li:nth-last-child(-n+2) .offer-row{border-bottom:0;padding-bottom:0}
.offer-gallery__list--single>li .offer-row{border-bottom:1px solid #efedf5;padding-top:10px;padding-bottom:10px}
.offer-gallery__list--single>li:first-child .offer-row{padding-top:0}
.offer-gallery__list--single>li:last-child .offer-row{border-bottom:0;padding-bottom:0}
.offer-row__thumb{background:#f3effd;border-radius:12px;width:84px;height:84px;display:block;position:relative;overflow:hidden}
.offer-row__thumb img{object-fit:cover}
.offer-row__like{top:14px;left:54px}
.offer-row__main{gap:2px;min-width:0;display:grid}
.offer-row__title{color:#14112b;text-overflow:ellipsis;white-space:nowrap;margin:3px 0 0;font-size:13px;font-weight:800;line-height:1.2;overflow:hidden}
.offer-row__price{color:#4c1ebc;letter-spacing:-.01em;white-space:nowrap;flex-wrap:nowrap;align-items:center;width:max-content;max-width:100%;margin-top:2px;font-size:14px;font-weight:800;display:inline-flex}
.offer-row__price img{flex:none;width:16px;height:17px}
@container (max-width:820px){.offer-gallery__body{grid-template-columns:minmax(0,240px) minmax(0,1fr);gap:16px}.offer-gallery__list{column-gap:16px}}
.offer-row__offer{color:#00777a;white-space:nowrap;margin-top:2px;font-size:13px;font-weight:800}
.offer-row__meta,.offer-row__foot{color:#8a879c;text-overflow:ellipsis;white-space:nowrap;font-size:11px;font-weight:600;overflow:hidden}
.offer-row__foot{color:#8a879c;font-weight:600}
@media (max-width:767px){.offer-gallery__head{height:auto;min-height:68px;padding:12px 16px}.offer-gallery__body,.offer-gallery__body--solo,.offer-gallery__list{grid-template-columns:minmax(0,1fr)}.offer-gallery__list>li:nth-child(-n+2) .offer-row,.offer-gallery__list>li:nth-last-child(-n+2) .offer-row{border-bottom:1px solid #efedf5;padding-top:10px;padding-bottom:10px}.offer-gallery__list>li:first-child .offer-row{padding-top:0}.offer-gallery__list>li:last-child .offer-row{border-bottom:0;padding-bottom:0}}
.offer-featured{transition:transform .15s cubic-bezier(.3,0,0,1),box-shadow .15s cubic-bezier(.3,0,0,1)}
.offer-featured__media img,.offer-row__thumb img{transition:transform .3s}
.offer-featured:hover{transform:translateY(-3px);box-shadow:0 12px 20px #1b00541f;box-shadow:0 12px 20px lab(4.47253% 54.5732 -62.8829/.12)}
.offer-featured:has(.offer-featured__hit:focus-visible){transform:translateY(-3px);box-shadow:0 12px 20px #1b00541f;box-shadow:0 12px 20px lab(4.47253% 54.5732 -62.8829/.12)}
.offer-featured:hover .offer-featured__media img{transform:scale(1.04)}
.offer-featured:active{transform:translateY(-1px)scale(.99);box-shadow:0 4px 10px #1b00541a;box-shadow:0 4px 10px lab(4.47253% 54.5732 -62.8829/.1)}
.offer-row__title{transition:color .15s}
.offer-row:hover .offer-row__thumb img{transform:scale(1.05)}
.offer-row:has(.offer-row__hit:focus-visible) .offer-row__thumb img{transform:scale(1.05)}
.offer-row:hover .offer-row__title{color:#3b1782}
.offer-row:has(.offer-row__hit:focus-visible) .offer-row__title{color:#3b1782}
.offer-row:active .offer-row__thumb img{transform:scale(.97)}
.offer-featured__hit:focus-visible,.offer-row__hit:focus-visible{outline-offset:2px;border-radius:12px;outline:2px solid #8460e5}
@media (prefers-reduced-motion:reduce){.offer-featured,.offer-featured__media img,.offer-row__thumb img{transition:none}.offer-featured:hover,.offer-featured:active,.offer-featured:hover .offer-featured__media img,.offer-row:hover .offer-row__thumb img,.offer-row:active .offer-row__thumb img{transform:none}.offer-featured:has(.offer-featured__hit:focus-visible){transform:none}.offer-row:has(.offer-row__hit:focus-visible) .offer-row__thumb img{transform:none}}
.offer-gallery a { color: inherit; }
.offer-featured__like, .offer-row__like { display: grid; }
.offer-featured__pills { right: 46px; flex-wrap: wrap; }
.offer-featured__foot { position: absolute; z-index: 2; left: 8px; bottom: 8px; display: flex; align-items: center; gap: 6px; }
.offer-featured__foot .offer-featured__count { position: static; }
.offer-row__thumb .gy-badge { position: absolute; z-index: 2; left: 4px; bottom: 4px; }
.offer-row__foot { margin: 0; }
` + GANAYA_BADGE_CSS;

const STAR = <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" fill="currentColor" /></svg>;
const TAG = <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z" fill="currentColor" /><circle cx="7.5" cy="8.5" r="1.6" fill="#fff" /></svg>;
const PIN = <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="10" r="2" fill="currentColor" /></svg>;
const CLOCK = <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 8v4l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;
const CAMERA = <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><circle cx="12" cy="13" r="3.2" fill="none" stroke="currentColor" strokeWidth="2" /></svg>;
const NEGOTIABLE = <span className="offer-pill offer-pill--negotiable">{TAG}Recibe propuestas</span>;
const img = (id: number) => `/demo/vendo-mis-cosas/vmc/${id}.jpg`;

export default function VmcCosasGallery(): JSX.Element {
  const [top, ...rest] = OFFERS;
  return (
    <section className="offer-gallery" aria-label="Ofertas de Vendo Mis Cosas">
      <style>{CSS}</style>
      <header className="offer-gallery__head">
        <div className="offer-gallery__brand">
          <span className="offer-gallery__mark" aria-hidden="true"><img src="/demo/vendo-mis-cosas/vmc/logo.png" alt="" className="offer-gallery__logo" /></span>
          <div className="offer-gallery__identity"><h2>Vendo Mis Cosas</h2><p>{OFFERS.length} ofertas</p></div>
        </div>
        <div style={{ flex: "none" }}><ProfileButton className="hib-lots-cta" aria-label="Ver todo el lote"><span>Ver todo</span><span>el lote</span></ProfileButton></div>
      </header>
      <div className="offer-gallery__body">
        <article className="offer-featured offer-featured--negotiable">
          <a className="offer-featured__hit" aria-label={`Ver detalle de ${top.name}`} href="#" />
          <div className="offer-featured__media">
            <img src={img(top.id)} alt="" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
            <span className="offer-featured__pills"><span className="offer-pill offer-pill--featured">{STAR}Destacado</span>{NEGOTIABLE}</span>
            <span className="offer-featured__foot">
              <span className="offer-featured__count">{CAMERA}1/{top.photos}</span>
              {top.ganaya ? <GanaYaBadge /> : null}
            </span>
          </div>
          <div className="offer-featured__like"><Clike name={top.name} /></div>
          <div className="offer-featured__body">
            <h3 className="offer-featured__name">{top.name}</h3>
            <div className="offer-featured__stats"><span>{PIN}{top.city}</span></div>
            <p className="offer-featured__time">{CLOCK}Cierra {top.close}</p>
          </div>
          <span className="offer-featured__bar" aria-hidden="true" />
        </article>
        <ul className="offer-gallery__list">
          {rest.map((o) => (
            <li key={o.id}>
              <article className="offer-row">
                <a className="offer-row__hit" aria-label={`Ver detalle de ${o.name}`} href="#" />
                <span className="offer-row__thumb">
                  <img src={img(o.id)} alt="" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
                  {o.ganaya ? <GanaYaBadge /> : null}
                </span>
                <div className="offer-row__like"><Clike name={o.name} size={26} /></div>
                <div className="offer-row__main">
                  {NEGOTIABLE}
                  <h3 className="offer-row__title">{o.name}</h3>
                  <p className="offer-row__foot">{o.city} · Cierra {o.close}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
