# CLAUDE.md — vmc-index-lab

Laboratorio del Home/index de VMC (Next.js en `apps/index-lab`). Es NUESTRO laboratorio: el repo de entrega es `jherrera-subastop/vmc-index-lab` (remote `origin`).

## Publicar y revisar (desde 2026-12-01)

Este repo se publica en Vercel **por Git**, desde un fork en la cuenta GitHub `ahuacchillo` (el plan Hobby del equipo `ahuacchillo-5451s-projects` solo puede conectarse a repos de esa cuenta). Ya no se publica a mano con `vercel deploy`.

- **Remote `lab`** = fork `git@github-subastop:ahuacchillo/vmc-index-lab.git`. Si falta: `git remote add lab git@github-subastop:ahuacchillo/vmc-index-lab.git`.
- **Link fijo por rama**: trabaja en tu rama y haz `git push lab <rama>`. Vercel la construye y la deja en
  `https://vmc-index-lab-git-<rama>-ahuacchillo-5451s-projects.vercel.app` (las `/` de la rama pasan a `-`). El link no cambia entre pushes y abre sin login.
- **Producción** (`https://vmc-index-lab.vercel.app`) = push a la rama de producción del lab: `index-lab-variaciones-base` (Home minimal). Nada más publica producción.
- **Entrega**: a Julio se le entrega como siempre: push de la rama a `origin` (`jherrera-subastop/vmc-index-lab`) y PR. El fork `lab` es adicional, no reemplaza la entrega.
- Commits en español.
- Nombres de rama cortos: si `vmc-index-lab-git-<rama>-…` pasa de 63 caracteres, Vercel lo recorta con un hash (p. ej. `vmc-index-lab-git-feat-mockup-5c0064-…`). El link sale en el check de GitHub o con `vercel api "/v6/deployments?projectId=vmc-index-lab&limit=5"`.
- Proyecto Vercel: `vmc-index-lab` (rootDirectory `apps/index-lab`, protección de deployments desactivada para que Julio abra los links sin cuenta). Los proyectos viejos (`vmc-home-minimal`, `vmc-index-variaciones`, `vmc-index-banners`, `vmc-ads`, `vmc-pandero-ads`) quedan congelados: no se borran ni se vuelven a publicar.
