---
name: generar-campeonato
description: >-
  Genera o actualiza apartados de competiciones oficiales dentro de la sección
  Campeonatos de AE Falcons Sabadell. Úsala siempre que el usuario pida añadir,
  replicar o actualizar un campeonato (Campeonato de Cataluña, Campeonato de
  España, torneos FCTT/RFETM) en campeonatos.html, usando un HTML externo como
  plantilla estructural y fuente de datos, pero aplicando siempre la temática
  visual oficial de AE Falcons.
---

# Generación de Campeonatos en AE Falcons

Esta skill define el estándar del proyecto para añadir o actualizar cuadros de campeonatos en `campeonatos.html` sin paso de compilación (HTML/CSS/JS estático).

## 1. Regla de oro: estructura sí, colores externos no

- Si el usuario adjunta un HTML independiente (como `Cuadro de Falcons en Reus 2026.html`), úsalo **únicamente como plantilla estructural y fuente de datos** (`PLAYERS`, `DAYS`, `COND`, avisos y enlaces oficiales).
- **Nunca** importes su paleta de colores (fondos claros, azules/naranjas externos, `@media (prefers-color-scheme: dark)` o fuentes ajenas).
- Aplica **siempre** la temática oficial de AE Falcons definida en `css/style.css`:
  - Fondos y tarjetas: `--color-bg-dark` (`#121212`), `--color-bg-card` (`#1e1e1e`), `--color-bg-card-hover` (`#262626`), bordes `#2b2b2b`.
  - Acentos y texto: `--color-primary` (`#d32f2f`), acento claro `#ff8a80`, `--color-text-white` (`#ffffff`), `--color-text-gray` (`#b0bec5`).
  - Estados: verde `#66bb6a` (partidos seguros / confirmación) y ámbar `#ffb74d` (eliminatorias posibles / avisos).
  - Tipografías del sitio: `--font-heading` (`Oswald`) y `--font-main` (`Inter`).
  - Las subpestañas (`.camp-subtabs` / `.camp-subtab`) deben mantener exactamente el mismo estilo que `.teams-mode-bar` / `.teams-mode-btn` de `teams.html`.

## 2. Subpestañas y navegación entre páginas

1. En `campeonatos.html`:
   - Añade un enlace de pestaña dentro de `.camp-subtabs`:
     ```html
     <a href="#<slug>" id="tab-<slug>" class="camp-subtab" role="tab" aria-selected="false" aria-controls="<slug>" data-camp-tab="<slug>">
         <i class="fas fa-trophy" aria-hidden="true"></i>
         <span data-i18n="nav_camp_<slug>">Nombre del Campeonato</span>
         <span class="camp-subtab-badge">Sede Año</span>
     </a>
     ```
   - Crea su panel `<main>` o `<section>` con `id="<slug>"`, `class="campeonato-wrap"`, `role="tabpanel"`, `aria-labelledby="tab-<slug>"`, `data-camp-panel="<slug>"` y el atributo `hidden` (todos los paneles empiezan ocultos y sin `.active` en su pestaña, mostrando `#camp-empty-state` hasta que el usuario seleccione un campeonato o llegue con `#<slug>` en la URL).
   - `initCampeonatosTabs()` en `js/public.js` gestiona automáticamente la apertura de la subsección al seleccionar una pestaña, oculta `#camp-empty-state`, sincroniza el hash y actualiza `.submenu a.active`.
2. En el `<ul class="submenu">` bajo `Campeonatos` de todas las páginas públicas con `<nav class="navbar">` (`index.html`, `activities.html`, `installations.html`, `info.html`, `coaches.html`, `teams.html`, `next.html`, `balance.html`, `calendar.html`, `campeonatos.html`, `ppxtt.html`):
   - Añade `<li><a href="campeonatos.html#<slug>" data-i18n="nav_camp_<slug>">Nombre del Campeonato</a></li>`.
   - Mantén también el enlace a `campeonatos.html` en `noticias.html` (`.topbar-links`).

## 3. Estructura estándar de 7 bloques dentro de `.campeonato-wrap`

Dentro de `<div class="camp-inner">` del panel `[data-camp-panel="<slug>"]`, conserva siempre esta secuencia:

1. **Cabecera (`.camp-hero`)**: `.kicker`, `<h1>`, descripción `<p>` y `.meta` (fechas, pabellón/sede, fecha de actualización).
2. **Estado / Avisos (`.status`)**: tarjetas `.box` con `.box-warn` (`.dot.a`) y `.box-ok` (`.dot.g`).
3. **Filtros sticky (`.filters`)**: `.label`, `.chips` (`Todo el club` + 1 chip por jugador/a con `aria-pressed`) y `.count` (`aria-live="polite"`).
4. **La plantilla**: cuadrícula `.roster` con botones `.player` (`.name`, `.cat`, `.events`). Al pulsar un jugador, activa su filtro y hace `scrollIntoView({ behavior: 'smooth', block: 'start' })` hacia el bloque de partidos seguros ajustando `scrollMarginTop` debajo de `.navbar` + `.filters`.
5. **Partidos seguros**: bloques `.day` (`.day-head` + filas `.match` con hora, badge `.mesa`, prueba, Falcons y rival). Al filtrar, oculta los partidos no coincidentes, oculta días sin partidos visibles y muestra `.empty` si queda a 0.
6. **Eliminatorias posibles**: cuadrícula `.camp-grid` con tarjetas `.camp-card.cond-card` (`.when-line`, `<h3>`, `<p>`), filtrables por jugador con su propio bloque `.empty`.
7. **Fuentes oficiales (`.sources`)**: lista `<ul>` de enlaces a PDFs/fichas oficiales (`target="_blank" rel="noopener"`) + nota explicativa `.note`.

## 4. Encapsulación JS e i18n (`ca` / `es` / `en`)

- **Un campeonato vs. múltiples campeonatos en `campeonatos.html`**:
  - El campeonato inaugural (`campionat-catalunya` / Reus 2026) usa `initCampeonatoReus2026()` en `js/public.js`.
  - Cuando coexistan **dos o más campeonatos** en `campeonatos.html`, **no dupliques IDs globales** (`#playerChips`, `#roster`, `#days`, `#condGrid`, `#countLine`, `#emptySeguros`, `#emptyCond`, `#seguros`): usa atributos/IDs prefijados por `<slug>` o consulta dentro del panel (`panel.querySelector(...)`) y reutiliza un inicializador parametrizado común `initChampionshipBoard(panel, config)` para `PLAYERS`, `DAYS` y `COND`.
- **Formato de datos**:
  - `PLAYERS`: `[{ id, name, short, cat, events }, ...]`
  - `DAYS`: `[{ title, sub, matches: [[hora, mesa, prueba, falcons, rival, "id1 id2"], ...] }, ...]`
  - `COND`: `[{ when, title, body, players: "id1 id2" }, ...]`
- **Multi-idioma**:
  - Añade todas las claves nuevas en `translations.ca`, `translations.es` y `translations.en` dentro de `js/public.js`.
  - Registra un hook de refresco (como `window.__refreshCampeonatoReus`) dentro de `applyLanguage()` para actualizar el chip global, la palabra de mesa (`Taula` / `Mesa` / `Table`) y el contador sin perder el jugador seleccionado.

## 5. Flujo Git y verificación obligatoria

1. **Antes de editar**: ejecuta `git pull origin main` (el repositorio recibe commits automáticos de GitHub Actions en `js/data.js` y `teams.html`).
2. **Validaciones**:
   - Comprueba que todas las páginas HTML enlazan a `campeonatos.html` y que no quedan colores del HTML externo en `css/style.css`.
   - Verifica la integridad de `PLAYERS`, `DAYS`, `COND`, el balance de llaves/paréntesis en `js/public.js` y que los enlaces externos de `fctt.cat` / `rfetm.es` devuelven HTTP `200`.
   - Levanta un servidor local (`python -m http.server`) y verifica HTTP `200` en `campeonatos.html`, `css/style.css` y `js/public.js`.
3. **Despliegue**: haz `git add`, `git commit` y `git push origin main` para que Netlify publique los cambios.
