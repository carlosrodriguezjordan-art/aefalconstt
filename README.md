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
