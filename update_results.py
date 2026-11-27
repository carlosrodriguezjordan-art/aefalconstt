#!/usr/bin/env python3
"""
Actualizador semanal automático de resultados y clasificaciones para AE Falcons Sabadell.

Hace scraping de las 14 URLs oficiales de RFETM (rfetm.es) y FCTT (fctt.cat)
correspondientes a la temporada 2026-2027 y actualiza limpiamente:
  - js/data.js    (defaultCalendar, CALENDAR_VERSION y mockData.rankings.meta)
  - teams.html    (tablas de clasificación y tarjetas de jornadas por equipo)

No requiere Node.js ni pasos de compilación; mantiene la arquitectura 100% estática.
"""
- run: python update_results.py
from __future__ import annotations

import datetime
import html
import json
import os
import re
import sys
from pathlib import Path
from typing import Any
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup

ROOT_DIR = Path(__file__).resolve().parents[2]
DATA_JS_PATH = ROOT_DIR / "js" / "data.js"
TEAMS_HTML_PATH = ROOT_DIR / "teams.html"

REQUEST_TIMEOUT = 25
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "ca,es;q=0.9,en;q=0.8",
}

TEAMS: list[dict[str, Any]] = [
    {
        "id": "primn",
        "team_name": "Primera Nacional Masculina",
        "group_label": "Grupo 4",
        "source": "rfetm",
        "url": "https://rfetm.es/public/resultados/2026-2027/view.php?liga=Mw==&grupo=4&subgrupo=S&jornada=0&sexo=M",
        "falcons_regex": r"FALCONS\s+SABADELL",
        "id_base": 100,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)",
    },
    {
        "id": "termn",
        "team_name": "Tercera Nacional Masculina",
        "group_label": "Grupo 1",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/grup-1/",
        "falcons_regex": r"FALCONS",
        "id_base": 150,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH. C/MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
    {
        "id": "dhf",
        "team_name": "División de Honor Femenina",
        "group_label": "Grupo 2",
        "source": "rfetm",
        "url": "https://rfetm.es/public/resultados/2026-2027/view.php?liga=Mg==&grupo=2&subgrupo=S&jornada=0&sexo=F",
        "falcons_regex": r"FALCONS\s+SABADELL",
        "id_base": 200,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)",
    },
    {
        "id": "primf",
        "team_name": "Primera Nacional Femenina",
        "group_label": "Grupo 3",
        "source": "rfetm",
        "url": "https://rfetm.es/public/resultados/2026-2027/view.php?liga=Mw==&grupo=3&subgrupo=S&jornada=0&sexo=F",
        "falcons_regex": r"FALCONS\s+SABADELL",
        "id_base": 250,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL - LLOC Nº35, 08208 Sabadell (Barcelona)",
    },
    {
        "id": "pref",
        "team_name": "Preferente",
        "group_label": "Grupo 3",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/rtb-pref-3/",
        "falcons_regex": r"FALCONS",
        "id_base": 300,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
    {
        "id": "segaa",
        "team_name": '2ª A "A"',
        "group_label": "Grupo 2",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/rtb-seg-a/",
        "falcons_regex": r"FALCONS",
        "id_base": 400,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
    {
        "id": "segab",
        "team_name": '2ª A "B"',
        "group_label": "Grupo 3",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/rtb-seg-a-2-2/",
        "falcons_regex": r"FALCONS",
        "id_base": 500,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
    {
        "id": "segb",
        "team_name": "2ª B",
        "group_label": "Grupo 1",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/rtb-seg-b/",
        "falcons_regex": r"FALCONS",
        "id_base": 600,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
    {
        "id": "teraa",
        "team_name": '3ª A "A"',
        "group_label": "Grupo 3",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/rtb-ter-a-3/",
        "falcons_regex": r"FALCONS",
        "id_base": 700,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
    {
        "id": "terab",
        "team_name": '3ª A "B"',
        "group_label": "Grupo 1",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/rtb-ter-a/",
        "falcons_regex": r"FALCONS",
        "id_base": 800,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
    {
        "id": "primc",
        "team_name": "Primera Comarcal",
        "group_label": "Grupo 2",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/rtb-1a-com-2/",
        "falcons_regex": r"FALCONS",
        "id_base": 900,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
    {
        "id": "segc",
        "team_name": "Segunda Comarcal",
        "group_label": "Grupo 1",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/rtb-2a-com/",
        "falcons_regex": r"FALCONS",
        "id_base": 1100,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
    {
        "id": "vet3b",
        "team_name": "3ª B de Veteranos",
        "group_label": "Grupo 1",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/rtb-vet-3ab-2/",
        "falcons_regex": r"FALCONS",
        "id_base": 1200,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
    {
        "id": "vet4c",
        "team_name": "4ª C de Veteranos",
        "group_label": "Grupo 2",
        "source": "fctt",
        "url": "https://fctt.cat/lligues/rtb-vet-4ac-2/",
        "falcons_regex": r"FALCONS",
        "id_base": 1300,
        "home_venue": "SALA TENNIS TAULA CAN BALSACH - C/ MARIA DE BELL-LLOC Nº35, 08208 SABADELL",
    },
]


def clean_text(text: str) -> str:
    return re.sub(r"\s+", " ", (text or "").strip())


def fetch_soup(session: requests.Session, url: str) -> BeautifulSoup:
    resp = session.get(url, headers=HEADERS, timeout=REQUEST_TIMEOUT)
    resp.raise_for_status()
    if not resp.encoding or resp.encoding.lower() == "iso-8859-1":
        resp.encoding = resp.apparent_encoding or "utf-8"
    return BeautifulSoup(resp.text, "html.parser")


def parse_dmy_to_iso(date_str: str) -> str | None:
    m = re.search(r"(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})", date_str or "")
    if not m:
        return None
    d, mo, y = int(m.group(1)), int(m.group(2)), int(m.group(3))
    if y < 100:
        y += 2000
    try:
        return f"{y:04d}-{mo:02d}-{d:02d}"
    except ValueError:
        return None


def iso_to_dmy(iso_date: str) -> str:
    parts = (iso_date or "").split("-")
    if len(parts) == 3:
        return f"{parts[2]}/{parts[1]}/{parts[0]}"
    return iso_date or ""


def parse_score(raw: str) -> tuple[int, int] | None:
    m = re.search(r"(\d+)\s*[-:]\s*(\d+)", raw or "")
    if not m:
        return None
    return int(m.group(1)), int(m.group(2))


def is_falcons(name: str, pattern: str) -> bool:
    return bool(re.search(pattern, name or "", re.IGNORECASE))


# ---------------------------------------------------------------------------
# Scrapers (RFETM & FCTT)
# ---------------------------------------------------------------------------


def extract_standings_from_soup(soup: BeautifulSoup, falcons_regex: str) -> list[dict[str, Any]]:
    """Extrae la tabla de clasificación desde RFETM o FCTT."""
    standings: list[dict[str, Any]] = []
    for table in soup.find_all("table"):
        headers = [clean_text(th.get_text()).lower() for th in table.find_all("th")]
        header_joined = " ".join(headers)
        if not headers:
            first_row = table.find("tr")
            if first_row:
                headers = [clean_text(c.get_text()).lower() for c in first_row.find_all(["th", "td"])]
                header_joined = " ".join(headers)

        looks_like_standings = (
            ("pts" in header_joined or "punts" in header_joined or "puntos" in header_joined)
            and ("equip" in header_joined or "club" in header_joined)
        )
        if not looks_like_standings:
            continue

        rows = table.find_all("tr")
        parsed_rows: list[dict[str, Any]] = []
        for idx, tr in enumerate(rows):
            cells = [clean_text(td.get_text()) for td in tr.find_all("td")]
            if len(cells) < 5:
                continue
            # Detectar posición numérica en primera columna
            pos_match = re.match(r"^(\d+)", cells[0])
            if not pos_match:
                continue
            pos = int(pos_match.group(1))
            team = cells[1]
            nums = [c for c in cells[2:] if re.match(r"^-?\d+$", c)]
            if len(nums) < 4:
                continue

            # Formato habitual RFETM/FCTT: EJ, EG, EP, PF, PC, Pts (o PJ, PG, PP, Pts)
            if len(nums) >= 6:
                ej, eg, ep, pf, pc, pts = nums[0], nums[1], nums[2], nums[3], nums[4], nums[-1]
            else:
                ej, eg, ep = nums[0], nums[1], nums[2]
                pf, pc = "-", "-"
                pts = nums[-1]

            parsed_rows.append(
                {
                    "pos": pos,
                    "team": team,
                    "ej": ej,
                    "eg": eg,
                    "ep": ep,
                    "pf": pf,
                    "pc": pc,
                    "pts": pts,
                    "highlight": is_falcons(team, falcons_regex),
                }
            )

        if len(parsed_rows) >= 4:
            standings = parsed_rows
            break

    return standings


def extract_matches_from_soup(
    soup: BeautifulSoup, team_cfg: dict[str, Any]
) -> tuple[list[dict[str, Any]], list[int]]:
    """Extrae los partidos de Falcons y las jornadas de descanso (bye) desde una página RFETM/FCTT."""
    falcons_regex = team_cfg["falcons_regex"]
    matches: list[dict[str, Any]] = []
    seen_jornadas: set[int] = set()
    all_jornadas: set[int] = set()
    current_jornada = 0

    for elem in soup.find_all(["h1", "h2", "h3", "h4", "h5", "div", "caption", "tr"]):
        if elem.name != "tr":
            txt = clean_text(elem.get_text())
            jm = re.match(r"^(?:Jornada|JORNADA)\s+(\d+)\b", txt)
            if jm:
                current_jornada = int(jm.group(1))
                all_jornadas.add(current_jornada)
            continue

        cells = [clean_text(c.get_text()) for c in elem.find_all(["td", "th"])]
        if not cells:
            continue
        row_text = " ".join(cells)
        jm_inline = re.search(r"(?:Jornada|J\.?)\s*(\d+)", row_text, re.IGNORECASE)
        if jm_inline and len(cells) <= 2:
            current_jornada = int(jm_inline.group(1))
            all_jornadas.add(current_jornada)
            continue

        if len(cells) < 3:
            continue

        # Buscar qué columnas contienen los nombres de los dos equipos
        falcons_indices = [i for i, c in enumerate(cells) if is_falcons(c, falcons_regex)]
        if not falcons_indices:
            continue

        j_num = current_jornada
        if jm_inline:
            j_num = int(jm_inline.group(1))
        if j_num <= 0:
            j_num = len(matches) + 1
        all_jornadas.add(j_num)

        # Extraer fecha, hora y marcador de las celdas
        iso_date = None
        time_str = ""
        score_tuple = None
        for c in cells:
            if not iso_date:
                iso_date = parse_dmy_to_iso(c)
            if not time_str:
                tm = re.search(r"\b(\d{1,2}:\d{2})\b", c)
                if tm:
                    time_str = tm.group(1)
            if score_tuple is None and re.fullmatch(r"\d+\s*[-:]\s*\d+", c):
                score_tuple = parse_score(c)

        # Determinar Local vs Visitante y rival
        team_candidates = [
            (i, c)
            for i, c in enumerate(cells)
            if len(c) >= 3
            and not re.fullmatch(r"[\d\s:/.-]+", c)
            and not re.match(r"^(?:Jornada|Acta|Ver|Info)", c, re.IGNORECASE)
        ]
        if len(team_candidates) < 2:
            continue

        local_idx, local_name = team_candidates[0]
        visit_idx, visit_name = team_candidates[1]

        if is_falcons(local_name, falcons_regex):
            location = "Local"
            opponent = visit_name
        elif is_falcons(visit_name, falcons_regex):
            location = "Visitante"
            opponent = local_name
        else:
            continue

        # Evitar filas de descanso registradas como rival "DESCANSA"
        if re.search(r"\bDESCANSA\b", opponent, re.IGNORECASE):
            continue

        # Si el marcador está en columnas separadas (ej. [local, scoreL, scoreV, visit])
        if score_tuple is None:
            between = [c for c in cells[local_idx + 1 : visit_idx] if re.fullmatch(r"\d+", c)]
            if len(between) == 2:
                score_tuple = (int(between[0]), int(between[1]))
            else:
                after = [c for c in cells[visit_idx + 1 :] if re.fullmatch(r"\d+", c)]
                if len(after) >= 2:
                    score_tuple = (int(after[0]), int(after[1]))

        played = score_tuple is not None
        result_str = None
        if played and score_tuple is not None:
            loc_pts, vis_pts = score_tuple
            # Guardamos siempre el resultado desde la perspectiva de Falcons (F-R)
            result_str = f"{loc_pts}-{vis_pts}" if location == "Local" else f"{vis_pts}-{loc_pts}"

        # Extraer sede si aparece en celdas posteriores
        venue = team_cfg["home_venue"] if location == "Local" else ""
        for idx, c in team_candidates[2:]:
            if len(c) > 10 and not re.search(r"finaliz|pendient", c, re.IGNORECASE):
                venue = c
                break

        if j_num in seen_jornadas:
            continue
        seen_jornadas.add(j_num)

        matches.append(
            {
                "id": team_cfg["id_base"] + len(matches) + 1,
                "jornada_num": j_num,
                "jornada": f"Jornada {j_num}",
                "date": iso_date or "",
                "time": time_str or "00:00",
                "opponent": opponent,
                "team": team_cfg["team_name"],
                "location": location,
                "venue": venue,
                "played": played,
                "status": "Finalizado" if played else "Pendiente por jugar",
                "result": result_str,
            }
        )

    matches.sort(key=lambda m: (m["jornada_num"], m["date"]))
    bye_jornadas = sorted(j for j in all_jornadas if j not in seen_jornadas)
    return matches, bye_jornadas


def scrape_team(session: requests.Session, team_cfg: dict[str, Any]) -> dict[str, Any]:
    soup = fetch_soup(session, team_cfg["url"])

    # FCTT suele incrustar la competición dentro de un iframe
    standings = extract_standings_from_soup(soup, team_cfg["falcons_regex"])
    matches, bye_jornadas = extract_matches_from_soup(soup, team_cfg)

    if not standings or not matches:
        for iframe in soup.find_all("iframe", src=True):
            iframe_url = urljoin(team_cfg["url"], iframe["src"])
            try:
                isoup = fetch_soup(session, iframe_url)
                if not standings:
                    standings = extract_standings_from_soup(isoup, team_cfg["falcons_regex"])
                if not matches:
                    matches, bye_jornadas = extract_matches_from_soup(isoup, team_cfg)
                if standings and matches:
                    break
            except Exception as exc:
                print(f"  [WARN] Error leyendo iframe {iframe_url}: {exc}")

    return {
        "standings": standings,
        "matches": matches,
        "bye_jornadas": bye_jornadas,
    }


# ---------------------------------------------------------------------------
# Lectura y actualización segura de js/data.js
# ---------------------------------------------------------------------------


def parse_existing_calendar(data_js: str) -> dict[str, list[dict[str, Any]]]:
    """Extrae los partidos existentes en js/data.js agrupados por equipo para respaldo."""
    by_team: dict[str, list[dict[str, Any]]] = {}
    m = re.search(r"const\s+defaultCalendar\s*=\s*\[(.*?)\n\];", data_js, re.DOTALL)
    if not m:
        return by_team

    for line in m.group(1).splitlines():
        line = line.strip().rstrip(",")
        if not line.startswith("{") or not line.endswith("}"):
            continue
        # Convertir claves JS sin comillas y comillas simples a JSON válido
        try:
            team_m = re.search(r"team:\s*(['\"])(.*?)\1", line)
            if not team_m:
                continue
            team_name = team_m.group(2)
            by_team.setdefault(team_name, []).append({"raw": line})
        except Exception:
            continue
    return by_team


def js_str(val: str) -> str:
    escaped = val.replace("\\", "\\\\").replace("'", "\\'")
    return f"'{escaped}'"


def format_calendar_entry(m: dict[str, Any]) -> str:
    res = "null" if m["result"] is None else js_str(str(m["result"]))
    played_str = "true" if m["played"] else "false"
    return (
        f"    {{ id: {m['id']}, jornada: {js_str(m['jornada'])}, "
        f"date: {js_str(m['date'])}, time: {js_str(m['time'])}, "
        f"opponent: {js_str(m['opponent'])}, team: {js_str(m['team'])}, "
        f"location: {js_str(m['location'])}, venue: {js_str(m['venue'])}, "
        f"played: {played_str}, status: {js_str(m['status'])}, result: {res} }}"
    )


def update_data_js(
    scraped_by_id: dict[str, dict[str, Any]],
) -> bool:
    original = DATA_JS_PATH.read_text(encoding="utf-8")
    existing_by_team = parse_existing_calendar(original)

    lines: list[str] = [
        "    // Temporada 2026-2027 — Actualizado automáticamente vía GitHub Actions",
    ]
    last_jornadas: dict[str, int] = {}

    for team_cfg in TEAMS:
        tid = team_cfg["id"]
        tname = team_cfg["team_name"]
        glabel = team_cfg["group_label"]
        scraped = scraped_by_id.get(tid, {})
        scraped_matches = scraped.get("matches") or []

        lines.append(f"    // ── {tname} ({glabel}) ──")
        if scraped_matches:
            # Conservar direcciones de sede existentes si el scraper devolvió vacío
            existing_rows = existing_by_team.get(tname, [])
            existing_venues: dict[str, str] = {}
            for er in existing_rows:
                om = re.search(r"opponent:\s*(['\"])(.*?)\1", er["raw"])
                vm = re.search(r"venue:\s*(['\"])(.*?)\1", er["raw"])
                lm = re.search(r"location:\s*(['\"])(.*?)\1", er["raw"])
                if om and vm and lm:
                    existing_venues[f"{lm.group(2)}|{om.group(2).upper()}"] = vm.group(2)

            max_played_j = 0
            for idx, m in enumerate(scraped_matches, start=1):
                m["id"] = team_cfg["id_base"] + idx
                if not m["venue"]:
                    key = f"{m['location']}|{m['opponent'].upper()}"
                    m["venue"] = existing_venues.get(key, team_cfg["home_venue"] if m["location"] == "Local" else "Sede por confirmar")
                if m["played"] and m["jornada_num"] > max_played_j:
                    max_played_j = m["jornada_num"]
                lines.append(format_calendar_entry(m) + ",")

            if max_played_j > 0:
                last_jornadas[tname] = max_played_j
        else:
            # Respaldo: mantener exactamente las entradas existentes para este equipo
            for er in existing_by_team.get(tname, []):
                lines.append(f"    {er['raw']},")

    # Quitar la coma final del último objeto
    for i in range(len(lines) - 1, -1, -1):
        if lines[i].endswith(","):
            lines[i] = lines[i][:-1]
            break

    new_calendar_block = "const defaultCalendar = [\n" + "\n".join(lines) + "\n];"
    updated = re.sub(
        r"const\s+defaultCalendar\s*=\s*\[.*?\n\];",
        lambda _: new_calendar_block,
        original,
        count=1,
        flags=re.DOTALL,
    )

    # Actualizar lastJornada en mockData.rankings.meta
    for tname, lj in last_jornadas.items():
        escaped_tname = re.escape(tname)
        updated = re.sub(
            rf"('{escaped_tname}'\s*:\s*\{{[^}}]*?lastJornada:\s*)\d+",
            rf"\g<1>{lj}",
            updated,
        )

    # Solo actualizar CALENDAR_VERSION si realmente cambió el contenido
    if updated != original:
        today_tag = datetime.date.today().strftime("%Y%m%d")
        updated = re.sub(
            r"const\s+CALENDAR_VERSION\s*=\s*'[^']+';",
            f"const CALENDAR_VERSION = '2026-2027-auto-{today_tag}';",
            updated,
            count=1,
        )
        DATA_JS_PATH.write_text(updated, encoding="utf-8", newline="\n")
        return True

    return False


# ---------------------------------------------------------------------------
# Actualización segura de teams.html
# ---------------------------------------------------------------------------


def render_standings_tbody(standings: list[dict[str, Any]]) -> str:
    rows_html: list[str] = ["                        <tbody>"]
    for r in standings:
        tr_attr = ' class="highlight"' if r["highlight"] else ""
        team_html = (
            f'<strong style="color:white;">{html.escape(r["team"])}</strong>'
            if r["highlight"]
            else html.escape(r["team"])
        )
        rows_html.append(
            f"                            <tr{tr_attr}>\n"
            f'                                <td class="pos">{r["pos"]}</td>\n'
            f"                                <td>{team_html}</td>\n"
            f'                                <td style="text-align: center;">{html.escape(str(r["ej"]))}</td>\n'
            f'                                <td style="text-align: center;">{html.escape(str(r["eg"]))}</td>\n'
            f'                                <td style="text-align: center;">{html.escape(str(r["ep"]))}</td>\n'
            f'                                <td style="text-align: center;">{html.escape(str(r["pf"]))}</td>\n'
            f'                                <td style="text-align: center;">{html.escape(str(r["pc"]))}</td>\n'
            f'                                <td style="text-align: center;"><strong>{html.escape(str(r["pts"]))}</strong></td>\n'
            f"                            </tr>"
        )
    rows_html.append("                        </tbody>")
    return "\n".join(rows_html)


def render_match_card(m: dict[str, Any]) -> str:
    if m["played"] and m["result"]:
        parts = m["result"].split("-")
        won = len(parts) == 2 and int(parts[0]) > int(parts[1])
        color = "#4CAF50" if won else "#f44336"
        score_html = f'<span style="font-size: 1.2rem; font-weight: bold; color: {color}; white-space: nowrap;">{html.escape(m["result"])}</span>'
        status_badge = '<span style="flex-shrink: 0; font-size: 0.65rem; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; background: rgba(255,255,255,0.07); color: #aaa;">Finalizado</span>'
    else:
        color = "#555"
        score_html = '<span style="font-size: 0.9rem; font-weight: bold; color: #888; white-space: nowrap;">vs</span>'
        status_badge = '<span style="flex-shrink: 0; font-size: 0.65rem; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; background: rgba(211,47,47,0.18); color: #ff8a80;">Pendiente</span>'

    loc_label = "🏠 Local" if m["location"] == "Local" else "✈️ Visitante"
    date_dmy = iso_to_dmy(m["date"])
    date_time = f"{date_dmy} {m['time']}".strip()

    return (
        f'                        <div class="card"\n'
        f'                            style="padding: 15px; border-left: 4px solid {color}; background: rgba(0,0,0,0.2);">\n'
        f"                            <div\n"
        f'                                style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">\n'
        f'                                <span>{html.escape(m["jornada"])} • {html.escape(date_time)}</span><span\n'
        f'                                    style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">{loc_label}</span>\n'
        f"                            </div>\n"
        f'                            <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;"><strong\n'
        f'                                    style="color: white; font-size: 0.95rem; line-height: 1.2;">{html.escape(m["opponent"])}</strong>{score_html}\n'
        f"                            </div>\n"
        f'                            <div style="margin-top: 10px; display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; font-size: 0.72rem; color: #888; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 8px;">\n'
        f'                                <span style="line-height: 1.3;">{html.escape(m["venue"])}</span>\n'
        f"                                {status_badge}\n"
        f"                            </div>\n"
        f"                        </div>"
    )


def render_bye_card(jornada_num: int) -> str:
    return (
        f'                        <div class="card"\n'
        f'                            style="padding: 15px; border-left: 4px solid #607D8B; background: rgba(0,0,0,0.2); opacity: 0.85;">\n'
        f"                            <div\n"
        f'                                style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">\n'
        f'                                <span>Jornada {jornada_num}</span><span\n'
        f'                                    style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px; color: #90A4AE;">💤 Descansa</span>\n'
        f"                            </div>\n"
        f'                            <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;"><strong\n'
        f'                                    style="color: #B0BEC5; font-size: 0.95rem; line-height: 1.2;">Jornada de descanso</strong><span\n'
        f'                                    style="font-size: 1.1rem; color: #90A4AE;">💤</span>\n'
        f"                            </div>\n"
        f"                        </div>"
    )


def update_teams_html(scraped_by_id: dict[str, dict[str, Any]]) -> bool:
    original = TEAMS_HTML_PATH.read_text(encoding="utf-8")
    updated = original

    for team_cfg in TEAMS:
        tid = team_cfg["id"]
        scraped = scraped_by_id.get(tid, {})
        standings = scraped.get("standings") or []
        matches = scraped.get("matches") or []
        bye_jornadas = scraped.get("bye_jornadas") or []

        if not standings and not matches:
            continue

        # Localizar el bloque completo del equipo en teams.html
        block_re = re.compile(
            rf'(<div\s+id="league-{re.escape(tid)}"[^>]*>.*?)(?=<div\s+id="league-|</div>\s*</section>)',
            re.DOTALL,
        )
        bm = block_re.search(updated)
        if not bm:
            continue

        block = bm.group(1)
        new_block = block

        if standings:
            new_tbody = render_standings_tbody(standings)
            new_block = re.sub(
                r"<tbody>.*?</tbody>",
                lambda _: new_tbody,
                new_block,
                count=1,
                flags=re.DOTALL,
            )

        if matches:
            # Mezclar partidos y jornadas de descanso en orden cronológico por jornada
            items: list[tuple[int, str]] = [(m["jornada_num"], render_match_card(m)) for m in matches]
            for bj in bye_jornadas:
                items.append((bj, render_bye_card(bj)))
            items.sort(key=lambda x: x[0])
            cards_html = "\n".join(c for _, c in items)

            new_block = re.sub(
                r'(<div\s+style="display:\s*grid;\s*grid-template-columns:[^"]*">\s*).*?(\s*</div>\s*</div>\s*</div>)',
                lambda m_obj: f"{m_obj.group(1)}{cards_html}{m_obj.group(2)}",
                new_block,
                count=1,
                flags=re.DOTALL,
            )

        if new_block != block:
            updated = updated[: bm.start(1)] + new_block + updated[bm.end(1) :]

    if updated != original:
        TEAMS_HTML_PATH.write_text(updated, encoding="utf-8", newline="\n")
        return True
    return False


# ---------------------------------------------------------------------------
# Entrada principal
# ---------------------------------------------------------------------------


def main() -> int:
    print("=== Actualización semanal AE Falcons (Temporada 2026-2027) ===")
    session = requests.Session()
    scraped_by_id: dict[str, dict[str, Any]] = {}
    ok_count = 0

    for team_cfg in TEAMS:
        tid = team_cfg["id"]
        tname = team_cfg["team_name"]
        try:
            data = scrape_team(session, team_cfg)
            n_st = len(data["standings"])
            n_ma = len(data["matches"])
            print(f"[OK] {tname} ({tid}): {n_st} filas clasificación, {n_ma} partidos")
            if n_st > 0 or n_ma > 0:
                ok_count += 1
            scraped_by_id[tid] = data
        except Exception as exc:
            print(f"[WARN] No se pudo actualizar {tname} ({tid}): {exc}")
            scraped_by_id[tid] = {"standings": [], "matches": [], "bye_jornadas": []}

    if ok_count == 0:
        print("[WARN] Ninguna fuente devolvió datos válidos; se conservan los archivos actuales.")
        return 0

    data_changed = update_data_js(scraped_by_id)
    teams_changed = update_teams_html(scraped_by_id)
    print(f"Resumen: js/data.js modificado={data_changed}, teams.html modificado={teams_changed}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
