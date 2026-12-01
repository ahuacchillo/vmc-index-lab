# Crítica del index VMC: v2 (/qa/home-index-rebase?cosas=v2) y minimal actual (/qa/home-index-minimal)

⚠️ DEGRADED: single-context (el worker no puede lanzar subagentes; la revisión de diseño y la del detector se hicieron en este mismo contexto, la de diseño primero).

Fecha: 2026-11-30 · Viewports: 1440×900 y 390×844 · Detector impeccable sobre la página en ejecución:
- **v2:** 88 problemas (37 textos funcionales de menos de 11 px, 21 de bajo contraste, 14 de paleta típica de IA, 6 tarjetas anidadas, 2 marquesinas, 2 brillos oscuros, entre otros).
- **minimal:** 37 problemas (26 textos de menos de 11 px, 3 tarjetas anidadas, 3 de bajo contraste, 2 franjas laterales y 2 puntos pulsantes).

**Puntaje:** 0–10, pensando en el comprador (encontrar y ofertar rápido) y en el vendedor (publicar).

| Sección | v2 | Minimal | Problemas (sin suavizar) | Decisión | Por qué, en una línea |
|---|---|---|---|---|---|
| **Header** | 3 | 3 | Concorde trae un header vacío: solo el logo y «Ingresa». No tiene buscador, ni favoritos, ni Mi Garaje, ni accesos. En la minimal, el buscador vive en el cuerpo y desaparece al bajar. | **Rediseñar** | Un ecommerce se maneja desde el header: buscar, ir a una categoría y entrar a la cuenta deben estar siempre a mano. |
| **Sidebar de íconos** | 2 | 2 | Cinco íconos sin texto en una columna fija de 76 px: no se entienden en 3 s, roban ancho a la grilla y en escritorio no dicen ni una categoría. | **Eliminar → menú de departamentos** | Las categorías tienen que leerse como palabras, en un panel que aparece al pedirlo. |
| **Buscador + chips (minimal)** | — | 5 | Un titular grande más el buscador empujan todo 380 px hacia abajo. Los chips duplican la sección de categorías. | **Fusionar en el header** | El buscador va donde el comprador lo espera, sin costar primera pantalla. |
| **Hero de campañas** | 4 | 4 | Ocupa entre 440 y 600 px: en la primera pantalla no se ve ningún producto. Las 3 campañas hablan al vendedor en la portada del comprador. En la v2 hay letras animadas, brillos y texto de 9 px. | **Rediseñar compacto** (≤ 280 px escritorio, ≤ 170 px móvil) | En un ecommerce los productos asoman arriba; la campaña acompaña, no tapa. |
| **VMC ahora** | 6 | 6 | Es lo más vivo y propio de VMC, pero en móvil se come casi una pantalla entera antes de los lotes. La v2 mezcla publicidad dentro del feed y usa texto de 9 px. Hay copy compartido con «auto». | **Conservar, compactar** (columna del alto del hero en escritorio; franja de una línea que se despliega en móvil) | Es prueba social en vivo: tiene que verse sin bloquear la compra. |
| **Tipo de oferta** | 4 | 5 | Dos tarjetas grandes que explican modalidades, pero no permiten filtrar. Duplica lo que ya dicen los badges. La v2 tiene animación de barrido infinita. | **Fusionar en el filtro de la grilla** (En vivo / Recibe ofertas con conteo y una línea de ayuda) | La modalidad es un filtro para comprar, no un folleto. |
| **Grillas por tienda (Autoplan, Mapfre)** | 5 | 6 | Ordenar el catálogo por tienda obliga al comprador a pensar en el vendedor antes que en el carro. Son dos grillas iguales con publicidad en medio. Las tarjetas de la v2 tienen 4 estilos distintos y texto de 9 px. | **Fusionar en una grilla principal** («Lotes disponibles», 5 por fila, con la tienda en cada tarjeta) | Un solo lugar para comparar; la tienda pasa a ser un dato. |
| **Tarjeta de lote** | 5 | 6 | Concorde trae una franja inferior gruesa de color, badges de 9–10 px y un hueco vacío en la de «Recibe ofertas» sin precio. | **Rediseñar dentro de OfferCard**: franja de 3 px, badges ≥ 11 px, meta con la tienda | Una tarjeta debe ser comparable de un vistazo y legible en un celular. |
| **Categorías** | 5 | 6 | Fotos de stock buenas, pero quedan como tercera sección y repiten lo de los chips. | **Reordenar y compactar** (después de la grilla, más bajas) | Quien no buscó encuentra un camino; quien buscó ya está comprando. |
| **Vende tus cosas** | 6 | 6 | 8 tarjetas en 2 filas pesan lo mismo que los carros. El texto «Haz tu propuesta» en mayúsculas de 10 px se lee como etiqueta. | **Rediseñar** en una fila de 6 (carrusel en móvil) | Es otro catálogo: se merece una vitrina, no una segunda grilla igual. |
| **Publicidad «¿Renovaste tecnología?»** | 3 | 3 | Iframe con tipografía mono y amarillo ajenos al sistema. Queda entre dos grillas de compra y le habla a empresas vendedoras. | **Reordenar** dentro de la zona de vendedores | Es mensaje para vender: va donde está el que vende. |
| **Valoriza** | 5 | 6 | Bloque grande aislado, separado de «Vende tu vehículo» por otra sección. | **Fusionar en «Vende en VMC»** | El vendedor ve en un solo lugar cuánto vale su carro, cómo publicarlo y cuánto cuesta. |
| **Vende tu vehículo + SubasCoins** | 5 | 6 | Tres tarjetas con pesos distintos; el panel morado era un vacío hasta que se agregó la persona. | **Fusionar en «Vende en VMC»** | Un recorrido para el vendedor: valoriza → publica → beneficio. |
| **Empresas** | 4 | 5 | En la v2 los logos son una marquesina infinita. Los conteos no coinciden con las grillas: Autoplan dice 3 lotes en Empresas y 9 en su tienda (dato heredado de la v2). | **Fusionar con las tiendas** («Tiendas en VMC», con el conteo de la tienda cuando existe) | Una sola puerta a cada vendedor y un solo número. |
| **Footer** | 0 | 0 | No existe: la página termina en seco, sin ayuda, términos ni libro de reclamaciones. | **Crear un footer mínimo** | La confianza y la ayuda se buscan abajo. |
| **Móvil** | 3 | 5 | v2: hero de 600 px más el feed completo antes del primer lote. Minimal: buscador que se va con el scroll y 8 tarjetas por sección (pantallas y pantallas). | **Rediseñar**: header compacto con buscador fijo, hero de 170 px, feed en una franja, carruseles | En el celular, el primer lote debe aparecer en la primera pantalla. |
| **Estados** | 3 | 3 | Ningún estado vacío para los filtros; no hay estado de carga; los botones naranjas de Concorde tienen texto blanco a 2.6:1 (sistema). | **Endurecer**: estado vacío en los filtros; el contraste del botón se reporta a Concorde | Un filtro que deja la grilla en blanco sin explicación parece una página rota. |

## Lo que se mantiene

- **Identidad:** morado de marca, personajes reales en las fotos, íconos de vidrio y el pulso en vivo (memoria: «minimal con personalidad»).
- **Componentes de Concorde:** OfferCard, BadgeStatus, Button y ProfileButton.

## Pendientes que no son de esta variante

- **Contraste del botón primario de Concorde:** texto blanco sobre #ED8936 a 2.6:1.
- **Copy de `feedPlan.ts`:** dice «auto»; es compartido con la v2.
- **Conteos de empresas:** inconsistentes en los datos de la v2.

## Ronda 3 (feedback del dueño sobre header, categorías, tiendas y buscador)

Evidencia: `evidence/home-index-minimal/r3/` (antes/después en 1440×900 y 390×844, dropdown, categorías, menú).

| Sección | Problema | Decisión |
|---|---|---|
| **Header y barra de accesos** | La barra de accesos se amontonaba a la izquierda y dejaba vacío el lado derecho; no había íconos de vidrio, así que el header no cubría lo que daba el sidebar. | Barra repartida de borde a borde del mismo contenedor de 1360 px que la página. Cada acceso y Mi Garaje/Favoritos llevan su ícono de vidrio sobre una ficha lila (nítido sobre el morado). Favoritos usa un corazón de vidrio con la misma receta. En móvil, Mi Garaje y Favoritos se ven como íconos con aria-label. |
| **Selector del buscador** | `<select>` nativo: estilo del sistema operativo y sin íconos. | Listbox propio (combobox APG): ícono de vidrio y conteo por categoría, ítem activo en lila, check en el seleccionado, sombra en dos capas; flechas, Inicio/Fin, Enter/Espacio, Esc, Tab y salto por letra. |
| **Explora por categoría** | Fichas de 90 px con miniatura de 56 px: planas y fáciles de saltar. | Foto protagonista en tarjeta 4:5, degradado morado para el texto, ícono de vidrio, flecha naranja y zoom al pasar. En móvil va en carrusel. |
| **Tiendas en VMC** | Logos de 64×30 px en filas iguales a un ítem de lista. | Vitrina por empresa: logo grande en una franja de 132 px, nombre, conteo, muestras de sus lotes cuando existen (+N) y «Ver tienda». En móvil va en carrusel. |
| **Botón naranja (pendiente heredado)** | Texto blanco sobre #ED8936: 2.6:1. | Solo en esta variante: el degradado termina en #AE8EFF y el texto va en morado profundo (≥ 5.7:1). El naranja no cambia. |
| **«auto» en VMC ahora (pendiente heredado)** | feedPlan.ts (compartido con la v2) dice «auto». | En esta variante se reescribe a «carro» al pintar el feed. Lo correcto es corregir feedPlan.ts cuando la v2 lo acepte. |
