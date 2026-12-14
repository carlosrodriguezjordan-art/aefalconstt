# AE Falcons Sabadell — Web Oficial (Temporada 2026-2027)

Web estática oficial del club de tenis de mesa **AE Falcons Sabadell**, desarrollada en **HTML5, CSS3 y JavaScript puro** (sin paso de compilación) y desplegada directamente en **Netlify**.

## Estructura del Proyecto

```text
AE_FALCONS/
├── index.html                  # Portada, valores y noticias
├── activities.html             # Escuelas y actividades
├── installations.html          # Instalaciones (Cal Balsach y Masia de Sant Oleguer)
├── info.html                   # Información del club y cuotas
├── coaches.html                # Staff técnico
├── teams.html                  # Los 14 equipos: clasificaciones, jornadas, actas y estadísticas
├── next.html                   # Próxima jornada de todos los equipos
├── balance.html                # Balance por Jornada (agrupado por fin de semana)
├── calendar.html               # Calendario oficial FCTT 2026/2027 (92 eventos)
├── ppxtt.html                  # Torneos OpenClub PPXTT
├── css/
│   └── style.css               # Diseño responsive oscuro/rojo
├── js/
│   ├── data.js                 # Fuente única de datos: calendario, 110+ actas oficiales y clasificaciones
│   ├── public.js               # Renderizado dinámico, i18n (CA/ES/EN), actas, estadísticas y balance
│   ├── auth.js                 # Autenticación interna
│   ├── dashboard.js            # Panel interno de gestión
│   └── firebase-config.js      # Configuración Firebase
├── images/                     # Recursos gráficos del club
├── netlify.toml                # Configuración de despliegue y cabeceras de seguridad en Netlify
└── .github/
    ├── workflows/
    │   └── weekly-update.yml   # GitHub Action semanal (lunes 07:30 UTC / manual)
    └── scripts/
        └── update_results.py   # Scraper RFETM y FCTT que actualiza js/data.js y teams.html
```

## Funcionalidades Principales

- **14 Equipos Oficiales (RFETM y FCTT):**
  - *Nacionales:* Primera Nacional Masculina (G4), Tercera Nacional Masculina (G1), División de Honor Femenina (G2), Primera Nacional Femenina (G3).
  - *Provinciales y Comarcales:* Preferente (G3), 2ª A "A", 2ª A "B", 2ª B, 3ª A "A", 3ª A "B", Primera Comarcal, Segunda Comarcal.
  - *Veteranos:* 3ª B de Veteranos, 4ª C de Veteranos.
- **Actas Oficiales Interactivas:** botón **Ver Acta Oficial** en cada partido disputado con alineaciones, parciales por set y marcador acumulado.
- **Estadísticas de Jugadores:** cálculo automático en tiempo real desde las actas oficiales (PJ, PG, PP, % victorias, sets, puntos e historial individual).
- **Balance por Jornada (`balance.html`):**
  - Marcador global del club por fin de semana de referencia.
  - Inclusión automática de concentraciones de **Primera Nacional Femenina** cuando coinciden en fecha.
  - Vinculación por proximidad de fechas de los partidos entre semana de **Veteranos** al fin de semana correspondiente.
  - Jugadores con pleno de 2 puntos, equipos en racha (≥ 2 victorias seguidas) y equipos en posición de ascenso / play-off.

## Automatización Semanal (GitHub Actions)

El flujo `.github/workflows/weekly-update.yml` se ejecuta automáticamente **todos los lunes a las 07:30 UTC** (y puede ejecutarse manualmente desde la pestaña **Actions → Actualización Semanal de Resultados → Run workflow**):

1. Instala `requests` y `beautifulsoup4` en el runner Ubuntu.
2. Ejecuta `.github/scripts/update_results.py` contra los enlaces oficiales de **RFETM** y **FCTT**, preservando intactas las actas previas si alguna web falla temporalmente.
3. Si detecta cambios en `js/data.js` o `teams.html`, realiza `git commit` y `git push` automático a `main`.

## Despliegue en Netlify

Netlify despliega automáticamente la raíz del repositorio (`/`) según `netlify.toml` cada vez que se actualiza la rama `main` (ya sea por un `push` manual o por el bot de GitHub Actions).

---

## Falcons Sabadell Noticias (Automatización Diaria 13:30)

El portal dedicado [noticias.html](noticias.html) publica y filtra las crónicas oficiales del club desde `data/noticias.json` (conectado también con el bloque de portada en `index.html`).

### Estructura añadida
- `noticias.html`, `css/styles.css`, `js/app.js`: portal estático con buscador en tiempo real, filtros por categoría (`Torneos FCTT`, `Ligas y Equipos`, `Deporte Adaptado`, `Club y Cantera`), paginación y modal con galería.
- `data/noticias.json`: base de datos JSON con metadatos (`ultima_actualizacion`, `total_noticias`) y el historial de artículos.
- `scripts/actualizar_noticias.py` y `scripts/fuentes.json`: motor en Python que consulta RSS y webs federativas/locales (`fctt.cat`, `rfetm.es`, medios de Sabadell), filtra menciones al club, evita duplicados y redacta crónicas.
- `scripts/requirements.txt`: dependencias de Python (`requests`, `beautifulsoup4`, `feedparser`, `google-genai`, `pytz`).
- `.github/workflows/publicar-noticias.yml`: flujo diario programado a las **13:30 hora peninsular española** (`Europe/Madrid`, cubriendo horario de verano e invierno con `cron: '30 11 * * *'` y `cron: '30 12 * * *'`).

### Despliegue en GitHub Pages y configuración de secretos

1. **Subir el repositorio a GitHub** en la rama `main`.
2. **Activar GitHub Pages** (si además de Netlify deseas servirlo desde GitHub Pages):
   - Ve a **Settings → Pages → Build and deployment**.
   - En **Source**, selecciona **Deploy from a branch** → rama **`main`** y carpeta **`/ (root)`** → **Save**.
   - El portal quedará accesible en `https://<tu-usuario>.github.io/<tu-repo>/noticias.html`.
3. **Activar permisos de escritura para GitHub Actions**:
   - Ve a **Settings → Actions → General → Workflow permissions**.
   - Selecciona **Read and write permissions** y guarda.
4. **Configurar la clave opcional de Google Gemini (`GEMINI_API_KEY`)**:
   - Ve a **Settings → Secrets and variables → Actions → New repository secret**.
   - Crea el secreto **`GEMINI_API_KEY`** con tu clave de Google AI Studio.
   - Si el secreto existe, `scripts/actualizar_noticias.py` usará el modelo `gemini-2.5-flash` (`google-genai`) para redactar las crónicas en español; si no existe, formateará las noticias automáticamente sin fallar.
5. **Ejecución manual de prueba**:
   - Ve a **Actions → Publicación Diaria de Noticias (13:30 España) → Run workflow**.
