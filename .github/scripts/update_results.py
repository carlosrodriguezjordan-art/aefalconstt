#!/usr/bin/env python3
"""
Actualizador semanal automático de resultados y clasificaciones para AE Falcons Sabadell.

Hace scraping de las 14 URLs oficiales de RFETM (rfetm.es) y FCTT (fctt.cat)
correspondientes a la temporada 2026-2027 y actualiza limpiamente:
  - js/data.js    (defaultCalendar, CALENDAR_VERSION y mockData.rankings.meta)
  - teams.html    (tablas de clasificación y tarjetas de jornadas por equipo)

No requiere Node.js ni pasos de compilación; mantiene la arquitectura 100% estática.
"""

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
            any(k in header_joined for k in ("pts", "ptos", "punts", "puntos"))
            and ("equip" in header_joined or "club" in header_joined)
        ) or (
            "ej" in header_joined and "eg" in header_joined and "ep" in header_joined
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
    seen_match_keys: set[tuple[int, str, str]] = set()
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

        match_key = (j_num, opponent.upper(), iso_date or "")
        if match_key in seen_match_keys:
            continue
        seen_match_keys.add(match_key)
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


def extract_fctt_matches_from_soup(
    soup: BeautifulSoup, team_cfg: dict[str, Any]
) -> tuple[list[dict[str, Any]], list[int]]:
    """Extrae los partidos de Falcons y descansos en fctt.cat desde h2.jornada-results-title y div.match-container."""
    falcons_regex = team_cfg["falcons_regex"]
    matches: list[dict[str, Any]] = []
    seen_jornadas: set[int] = set()
    seen_match_keys: set[tuple[int, str, str]] = set()
    all_jornadas: set[int] = set()
    current_jornada = 0

    for elem in soup.select("h2.jornada-results-title, div.match-container"):
        if elem.name == "h2":
            jm = re.search(r"(\d+)", clean_text(elem.get_text()))
            if jm:
                current_jornada = int(jm.group(1))
                all_jornadas.add(current_jornada)
            continue

        home_el = elem.select_one(".team-home")
        away_el = elem.select_one(".team-away")
        if not home_el or not away_el:
            continue

        home_name = clean_text(home_el.get_text())
        away_name = clean_text(away_el.get_text())

        if is_falcons(home_name, falcons_regex):
            location = "Local"
            opponent = away_name
        elif is_falcons(away_name, falcons_regex):
            location = "Visitante"
            opponent = home_name
        else:
            continue

        if not opponent or re.search(r"\bDESCANSA\b", opponent, re.IGNORECASE):
            continue

        j_num = current_jornada if current_jornada > 0 else (len(matches) + 1)
        all_jornadas.add(j_num)

        dt_el = elem.select_one(".match-datetime")
        dt_txt = clean_text(dt_el.get_text(" ")) if dt_el else ""
        iso_date = parse_dmy_to_iso(dt_txt)
        tm = re.search(r"\b(\d{1,2}:\d{2})\b", dt_txt)
        time_str = tm.group(1) if tm else "00:00"

        score_el = elem.select_one(".match-score")
        score_txt = clean_text(score_el.get_text()) if score_el else ""
        score_tuple = parse_score(score_txt)
        played = score_tuple is not None
        result_str = None
        if played and score_tuple is not None:
            loc_pts, vis_pts = score_tuple
            result_str = f"{loc_pts}-{vis_pts}" if location == "Local" else f"{vis_pts}-{loc_pts}"

        field_el = elem.select_one(".field-info")
        venue = ""
        if field_el:
            venue_txt = clean_text(field_el.get_text(" "))
            venue = re.sub(r"^Terreny\s+de\s+joc\s*:\s*", "", venue_txt, flags=re.IGNORECASE).strip()
        if not venue and location == "Local":
            venue = team_cfg["home_venue"]

        match_key = (j_num, opponent.upper(), iso_date or "")
        if match_key in seen_match_keys:
            continue
        seen_match_keys.add(match_key)
        seen_jornadas.add(j_num)

        matches.append(
            {
                "id": team_cfg["id_base"] + len(matches) + 1,
                "jornada_num": j_num,
                "jornada": f"Jornada {j_num}",
                "date": iso_date or "",
                "time": time_str,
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


def _extract_matches_auto(
    soup: BeautifulSoup, team_cfg: dict[str, Any]
) -> tuple[list[dict[str, Any]], list[int]]:
    if team_cfg.get("source") == "fctt":
        matches, byes = extract_fctt_matches_from_soup(soup, team_cfg)
        if matches:
            return matches, byes
    return extract_matches_from_soup(soup, team_cfg)


def scrape_team(session: requests.Session, team_cfg: dict[str, Any]) -> dict[str, Any]:
    soup = fetch_soup(session, team_cfg["url"])

    # FCTT suele incrustar la competición en bloques propios o dentro de un iframe
    standings = extract_standings_from_soup(soup, team_cfg["falcons_regex"])
    matches, bye_jornadas = _extract_matches_auto(soup, team_cfg)

    if not standings or not matches:
        for iframe in soup.find_all("iframe", src=True):
            iframe_url = urljoin(team_cfg["url"], iframe["src"])
            try:
                isoup = fetch_soup(session, iframe_url)
                if not standings:
                    standings = extract_standings_from_soup(isoup, team_cfg["falcons_regex"])
                if not matches:
                    matches, bye_jornadas = _extract_matches_auto(isoup, team_cfg)
                if standings and matches:
                    break
            except Exception as exc:
                print(f"  [WARN] Error leyendo iframe {iframe_url}: {exc}")

    return {
        "standings": standings,
        "matches": matches,
        "bye_jornadas": bye_jornadas,
    }


def scrape_rfetm_acta(
    session: requests.Session,
    acta_url: str,
    team_cfg: dict[str, Any],
    match_info: dict[str, Any],
) -> dict[str, Any] | None:
    """Extrae el acta oficial completa de un encuentro RFETM normalizada desde la perspectiva de Falcons."""
    try:
        soup = fetch_soup(session, acta_url)
    except Exception as exc:
        print(f"  [WARN] No se pudo cargar acta {acta_url}: {exc}")
        return None

    full_text = clean_text(soup.get_text(" "))
    arb_m = re.search(r"[ÁA]rbitro[:\s]+([A-ZÁÉÍÓÚÑÜ\s.,'-]{4,60}?)(?:\s{2,}|Fecha|Hora|Licencia|$)", full_text, re.IGNORECASE)
    arbitro = clean_text(arb_m.group(1)) if arb_m else ""

    falcons_is_local = match_info["location"] == "Local"
    local_name = "FALCONS SABADELL - SMATSA AGORA GRUP" if falcons_is_local else match_info["opponent"]
    visit_name = match_info["opponent"] if falcons_is_local else "FALCONS SABADELL - SMATSA AGORA GRUP"

    # Extraer alineaciones (licencia, letra A/B/C o X/Y/Z, nombre)
    alineacion_abc: list[dict[str, str]] = []
    alineacion_xyz: list[dict[str, str]] = []
    for tr in soup.find_all("tr"):
        cells = [clean_text(c.get_text()) for c in tr.find_all(["td", "th"])]
        if len(cells) < 3:
            continue
        for idx, c in enumerate(cells):
            if c in ("A", "B", "C") and idx + 1 < len(cells):
                lic = next((x for x in cells[max(0, idx - 1) : idx + 3] if re.fullmatch(r"\d{3,6}", x)), "")
                nom = next((x for x in cells[idx + 1 :] if len(x) > 4 and not re.fullmatch(r"[\d\s-]+", x)), "")
                if nom and not any(p["letra"] == c for p in alineacion_abc):
                    alineacion_abc.append({"letra": c, "licencia": lic, "nombre": nom})
            elif c in ("X", "Y", "Z") and idx + 1 < len(cells):
                lic = next((x for x in cells[max(0, idx - 1) : idx + 3] if re.fullmatch(r"\d{3,6}", x)), "")
                nom = next((x for x in cells[idx + 1 :] if len(x) > 4 and not re.fullmatch(r"[\d\s-]+", x)), "")
                if nom and not any(p["letra"] == c for p in alineacion_xyz):
                    alineacion_xyz.append({"letra": c, "licencia": lic, "nombre": nom})

    # En RFETM el equipo local suele ocupar X/Y/Z (derecha) y el visitante A/B/C (izquierda)
    falcons_uses_xyz = falcons_is_local
    alineacion_falcons = alineacion_xyz if falcons_uses_xyz else alineacion_abc
    alineacion_rival = alineacion_abc if falcons_uses_xyz else alineacion_xyz

    # Extraer tabla de encuentros individuales y dobles
    encuentros: list[dict[str, Any]] = []
    total_sets_f = 0
    total_sets_r = 0
    total_pts_f = 0
    total_pts_r = 0

    for tr in soup.find_all("tr"):
        cells = [clean_text(c.get_text()) for c in tr.find_all("td")]
        if len(cells) < 6:
            continue
        # Detectar filas con parciales (ej. 11-4, 8-11, etc.)
        parciales_raw = [c for c in cells if re.fullmatch(r"\d{1,2}\s*-\s*\d{1,2}", c)]
        if len(parciales_raw) < 3:
            continue

        order_num = len(encuentros) + 1
        row_str = " ".join(cells)
        is_doubles = bool(re.search(r"\b(?:DOBLES|\(D\)|/)\b", row_str, re.IGNORECASE))
        tipo = "Dobles" if is_doubles else "Individual"

        # Normalizar parciales (Falcons siempre primero)
        parciales: list[str] = []
        sets_f = 0
        sets_r = 0
        for p_raw in parciales_raw[:5]:
            a_str, b_str = re.split(r"\s*-\s*", p_raw)
            a_val, b_val = int(a_str), int(b_str)
            # En actas RFETM, si Falcons está a la derecha (X/Y/Z), invertimos los parciales
            pf, pr = (b_val, a_val) if falcons_uses_xyz else (a_val, b_val)
            parciales.append(f"{pf}-{pr}")
            total_pts_f += pf
            total_pts_r += pr
            if pf > pr:
                sets_f += 1
            elif pr > pf:
                sets_r += 1

        total_sets_f += sets_f
        total_sets_r += sets_r

        # Nombres de jugadores en las celdas de texto
        text_cells = [c for c in cells if len(c) > 4 and not re.fullmatch(r"[\d\s:/.-]+", c)]
        left_p = text_cells[0] if len(text_cells) >= 1 else ""
        right_p = text_cells[1] if len(text_cells) >= 2 else ""
        j_falcons = right_p if falcons_uses_xyz else left_p
        j_rival = left_p if falcons_uses_xyz else right_p

        encuentros.append(
            {
                "orden": order_num,
                "tipo": tipo,
                "jugador_falcons": j_falcons,
                "jugador_rival": j_rival,
                "parciales": parciales,
                "sets_falcons": sets_f,
                "sets_rival": sets_r,
                "marcador_acumulado": "",
            }
        )

    if not encuentros:
        return None

    # Calcular marcador acumulado (Local - Visitante)
    acc_loc = 0
    acc_vis = 0
    for enc in encuentros:
        f_won = enc["sets_falcons"] > enc["sets_rival"]
        if (f_won and falcons_is_local) or (not f_won and not falcons_is_local):
            acc_loc += 1
        else:
            acc_vis += 1
        enc["marcador_acumulado"] = f"{acc_loc} - {acc_vis}"

    return {
        "categoria": f"{team_cfg['team_name']} - {team_cfg['group_label']}",
        "temporada": "2026-2027",
        "equipo": "FALCONS SABADELL - SMATSA AGORA GRUP",
        "jornada": match_info["jornada_num"],
        "fecha": match_info["date"],
        "hora": match_info["time"],
        "pabellon": match_info["venue"],
        "condicion": match_info["location"],
        "local": local_name,
        "visitante": visit_name,
        "marcador_global": f"{acc_loc} - {acc_vis}",
        "arbitro": arbitro,
        "alineacion_falcons": alineacion_falcons,
        "alineacion_rival": alineacion_rival,
        "encuentros": encuentros,
        "totales": {
            "juegos": f"{total_sets_f} / {total_sets_r}",
            "puntos": f"{total_pts_f} / {total_pts_r}",
        },
    }


def _match_has_saved_acta(m: dict[str, Any], saved_keys: set[tuple[str, str]] | None) -> bool:
    if not saved_keys:
        return False
    j_key = str(m.get("jornada") or "").strip().upper()
    o_key = str(m.get("opponent") or "").strip().upper()
    return (j_key, o_key) in saved_keys or (j_key, "") in saved_keys


def enrich_rfetm_actas(
    session: requests.Session,
    team_cfg: dict[str, Any],
    matches: list[dict[str, Any]],
    saved_acta_keys: set[tuple[str, str]] | None = None,
) -> None:
    """Recorre &jornada=1..N en RFETM para localizar y parsear el acta oficial de cada partido nuevo disputado."""
    if team_cfg.get("source") != "rfetm":
        return
    base_url = team_cfg["url"]
    soup_cache: dict[int, BeautifulSoup] = {}
    for m in matches:
        if not m.get("played") or _match_has_saved_acta(m, saved_acta_keys):
            continue
        j_num = m["jornada_num"]
        j_url = re.sub(r"jornada=\d+", f"jornada={j_num}", base_url)
        try:
            if j_num not in soup_cache:
                soup_cache[j_num] = fetch_soup(session, j_url)
            jsoup = soup_cache[j_num]
            opp_key = re.sub(r"\s+", " ", (m.get("opponent") or "").upper()).strip()
            acta_href = None
            for tr in jsoup.find_all("tr"):
                row_txt = clean_text(tr.get_text())
                if is_falcons(row_txt, team_cfg["falcons_regex"]):
                    if opp_key and opp_key[:12] not in row_txt.upper():
                        continue
                    for a in tr.find_all("a", href=True):
                        if "acta" in a["href"].lower() or "encuentro" in a["href"].lower():
                            acta_href = urljoin(j_url, a["href"])
                            break
                if acta_href:
                    break
            if acta_href:
                acta = scrape_rfetm_acta(session, acta_href, team_cfg, m)
                if acta:
                    m["acta"] = acta
        except Exception as exc:
            print(f"  [WARN] Error buscando acta J{j_num} ({team_cfg['id']}): {exc}")


def enrich_fctt_actas(
    session: requests.Session,
    team_cfg: dict[str, Any],
    matches: list[dict[str, Any]],
    saved_acta_keys: set[tuple[str, str]] | None = None,
) -> None:
    """Recorre ?jornada=1..N en fctt.cat y parsea table.match-results-table solo para actas nuevas."""
    if team_cfg.get("source") != "fctt":
        return
    base_url = team_cfg["url"].rstrip("/") + "/"
    for m in matches:
        if not m.get("played") or _match_has_saved_acta(m, saved_acta_keys):
            continue
        j_num = m["jornada_num"]
        j_url = f"{base_url}?jornada={j_num}"
        try:
            jsoup = fetch_soup(session, j_url)
            target_table = None
            target_card = None
            for tbl in jsoup.select("table.match-results-table"):
                card = tbl.find_parent(["div", "article", "section"]) or tbl
                if is_falcons(clean_text(card.get_text()), team_cfg["falcons_regex"]):
                    target_table = tbl
                    target_card = card
                    break
            if target_table is None:
                continue

            # Determinar en qué columna (izq A/B/C vs der Y/X/Z) aparece Falcons
            ths = [clean_text(th.get_text()) for th in target_table.find_all("th")]
            left_hdr = ths[0] if len(ths) > 0 else ""
            right_hdr = ths[-1] if len(ths) > 1 else ""
            falcons_on_right = is_falcons(right_hdr, team_cfg["falcons_regex"]) and not is_falcons(
                left_hdr, team_cfg["falcons_regex"]
            )

            card_txt = clean_text(target_card.get_text(" ")) if target_card else ""
            arb_m = re.search(r"[ÀÁA]rbitre[:\s]+([A-ZÀ-ÿ\s.,'-]{4,60}?)(?:\s{2,}|Terreny|Descarregar|$)", card_txt, re.IGNORECASE)
            arbitro = clean_text(arb_m.group(1)) if arb_m else ""

            al_f: list[dict[str, str]] = []
            al_r: list[dict[str, str]] = []
            encuentros: list[dict[str, Any]] = []
            total_sf = total_sr = total_pf = total_pr = 0

            for tr in target_table.select("tbody tr"):
                tds = tr.find_all("td")
                if len(tds) < 6:
                    continue
                cells = [clean_text(td.get_text(" ")) for td in tds]
                parciales_raw = [c for c in cells if re.fullmatch(r"\d{1,2}\s*-\s*\d{1,2}", c)]
                if len(parciales_raw) < 3:
                    continue

                # Extraer jugadores y licencias (codi_jugador en enlaces)
                player_links = [
                    (clean_text(a.get_text()), re.search(r"codi_jugador=(\d+)", a.get("href", "")))
                    for a in tr.find_all("a", href=True)
                    if "codi_jugador=" in a.get("href", "")
                ]
                left_td = cells[0]
                right_td = cells[1] if len(cells) > 1 else ""
                for idx, c in enumerate(cells):
                    if re.fullmatch(r"\d{1,2}\s*-\s*\d{1,2}", c):
                        right_td = cells[idx - 1] if idx >= 2 else right_td
                        break

                j_falcons = right_td if falcons_on_right else left_td
                j_rival = left_td if falcons_on_right else right_td
                is_doubles = bool(re.search(r"(?:Db|Dobles|/)", f"{j_falcons} {j_rival}", re.IGNORECASE))

                if not is_doubles and len(player_links) >= 2:
                    l_name, l_lic_m = player_links[0]
                    r_name, r_lic_m = player_links[1]
                    f_name, f_lic = (r_name, r_lic_m.group(1) if r_lic_m else "") if falcons_on_right else (l_name, l_lic_m.group(1) if l_lic_m else "")
                    o_name, o_lic = (l_name, l_lic_m.group(1) if l_lic_m else "") if falcons_on_right else (r_name, r_lic_m.group(1) if r_lic_m else "")
                    f_let_m = re.search(r"\(([A-Z])\)", j_falcons)
                    o_let_m = re.search(r"\(([A-Z])\)", j_rival)
                    if f_name and not any(p["nombre"] == f_name for p in al_f):
                        al_f.append({"letra": f_let_m.group(1) if f_let_m else "", "licencia": f_lic, "nombre": f_name})
                    if o_name and not any(p["nombre"] == o_name for p in al_r):
                        al_r.append({"letra": o_let_m.group(1) if o_let_m else "", "licencia": o_lic, "nombre": o_name})

                parciales: list[str] = []
                sf = sr = 0
                for p_raw in parciales_raw[:5]:
                    a_s, b_s = re.split(r"\s*-\s*", p_raw)
                    a_v, b_v = int(a_s), int(b_s)
                    pf, pr = (b_v, a_v) if falcons_on_right else (a_v, b_v)
                    parciales.append(f"{pf}-{pr}")
                    total_pf += pf
                    total_pr += pr
                    if pf > pr:
                        sf += 1
                    elif pr > pf:
                        sr += 1
                total_sf += sf
                total_sr += sr

                encuentros.append(
                    {
                        "orden": len(encuentros) + 1,
                        "tipo": "Dobles" if is_doubles else "Individual",
                        "jugador_falcons": j_falcons,
                        "jugador_rival": j_rival,
                        "parciales": parciales,
                        "sets_falcons": sf,
                        "sets_rival": sr,
                        "marcador_acumulado": "",
                    }
                )

            if not encuentros:
                continue

            falcons_is_local = m["location"] == "Local"
            acc_l = acc_v = 0
            for enc in encuentros:
                f_won = enc["sets_falcons"] > enc["sets_rival"]
                if (f_won and falcons_is_local) or (not f_won and not falcons_is_local):
                    acc_l += 1
                else:
                    acc_v += 1
                enc["marcador_acumulado"] = f"{acc_l} - {acc_v}"

            m["acta"] = {
                "categoria": f"{team_cfg['team_name']} - {team_cfg['group_label']}",
                "temporada": "2026-2027",
                "equipo": "FALCONS SBD - SMATSA",
                "jornada": j_num,
                "fecha": m["date"],
                "hora": m["time"],
                "pabellon": m["venue"],
                "condicion": m["location"],
                "local": "FALCONS SBD - SMATSA" if falcons_is_local else m["opponent"],
                "visitante": m["opponent"] if falcons_is_local else "FALCONS SBD - SMATSA",
                "marcador_global": f"{acc_l} - {acc_v}",
                "arbitro": arbitro,
                "alineacion_falcons": al_f,
                "alineacion_rival": al_r,
                "encuentros": encuentros,
                "totales": {
                    "juegos": f"{total_sf} / {total_sr}",
                    "puntos": f"{total_pf} / {total_pr}",
                },
            }
        except Exception as exc:
            print(f"  [WARN] Error buscando acta FCTT J{j_num} ({team_cfg['id']}): {exc}")


# ---------------------------------------------------------------------------
# Lectura y actualización segura de js/data.js
# ---------------------------------------------------------------------------


def _extract_top_level_objects(array_body: str) -> list[str]:
    """Extrae cada objeto JS `{ ... }` de primer nivel (una línea o multilínea) dentro de defaultCalendar."""
    objs: list[str] = []
    i = 0
    n = len(array_body)
    depth = 0
    start = -1
    in_single = in_double = in_line_comment = in_block_comment = False

    while i < n:
        ch = array_body[i]
        nxt = array_body[i + 1] if i + 1 < n else ""

        if in_line_comment:
            if ch == "\n":
                in_line_comment = False
            i += 1
            continue
        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
                i += 2
                continue
            i += 1
            continue
        if in_single:
            if ch == "\\":
                i += 2
                continue
            if ch == "'":
                in_single = False
            i += 1
            continue
        if in_double:
            if ch == "\\":
                i += 2
                continue
            if ch == '"':
                in_double = False
            i += 1
            continue

        if ch == "/" and nxt == "/":
            in_line_comment = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            i += 2
            continue
        if ch == "'":
            in_single = True
            i += 1
            continue
        if ch == '"':
            in_double = True
            i += 1
            continue

        if ch == "{":
            if depth == 0:
                start = i
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0 and start != -1:
                objs.append(array_body[start : i + 1].strip())
                start = -1
        i += 1

    return objs


def _extract_acta_raw(obj_raw: str) -> str | None:
    """Extrae el bloque literal `{ ... }` del campo `acta:` si existe en un objeto de partido."""
    m = re.search(r"\bacta\s*:\s*\{", obj_raw)
    if not m:
        return None
    brace_start = m.end() - 1
    objs = _extract_top_level_objects(obj_raw[brace_start:])
    return objs[0] if objs else None


def parse_existing_calendar(data_js: str) -> dict[str, list[dict[str, Any]]]:
    """Extrae los partidos existentes en js/data.js (una línea o multilínea) agrupados por equipo para respaldo y preservación de actas."""
    by_team: dict[str, list[dict[str, Any]]] = {}
    m = re.search(r"const\s+defaultCalendar\s*=\s*\[(.*?)\n\];", data_js, re.DOTALL)
    if not m:
        return by_team

    for raw_obj in _extract_top_level_objects(m.group(1)):
        team_m = re.search(r"\bteam\s*:\s*(['\"])(.*?)\1", raw_obj)
        if not team_m:
            continue
        team_name = team_m.group(2)
        jornada_m = re.search(r"\bjornada\s*:\s*(['\"])(.*?)\1", raw_obj)
        time_m = re.search(r"\btime\s*:\s*(['\"])(.*?)\1", raw_obj)
        opp_m = re.search(r"\bopponent\s*:\s*(['\"])(.*?)\1", raw_obj)
        loc_m = re.search(r"\blocation\s*:\s*(['\"])(.*?)\1", raw_obj)
        venue_m = re.search(r"\bvenue\s*:\s*(['\"])(.*?)\1", raw_obj)
        acta_raw = _extract_acta_raw(raw_obj)
        by_team.setdefault(team_name, []).append(
            {
                "raw": raw_obj,
                "jornada": jornada_m.group(2) if jornada_m else "",
                "time": time_m.group(2) if time_m else "",
                "opponent": opp_m.group(2) if opp_m else "",
                "location": loc_m.group(2) if loc_m else "",
                "venue": venue_m.group(2) if venue_m else "",
                "acta_raw": acta_raw,
            }
        )
    return by_team


def js_str(val: str) -> str:
    escaped = val.replace("\\", "\\\\").replace("'", "\\'")
    return f"'{escaped}'"


def format_calendar_entry(m: dict[str, Any]) -> str:
    res = "null" if m["result"] is None else js_str(str(m["result"]))
    played_str = "true" if m["played"] else "false"
    acta_part = ""
    if m.get("acta"):
        acta_json = json.dumps(m["acta"], ensure_ascii=False)
        acta_part = f", acta: {acta_json}"
    elif m.get("acta_raw"):
        acta_part = f", acta: {m['acta_raw']}"
    return (
        f"    {{ id: {m['id']}, jornada: {js_str(m['jornada'])}, "
        f"date: {js_str(m['date'])}, time: {js_str(m['time'])}, "
        f"opponent: {js_str(m['opponent'])}, team: {js_str(m['team'])}, "
        f"location: {js_str(m['location'])}, venue: {js_str(m['venue'])}, "
        f"played: {played_str}, status: {js_str(m['status'])}, result: {res}{acta_part} }}"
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
            # Conservar direcciones de sede, horas reales y actas previas si el scraper no pudo obtenerlas
            existing_rows = existing_by_team.get(tname, [])
            existing_venues: dict[str, str] = {}
            existing_times_by_j_opp: dict[str, str] = {}
            existing_times_by_j: dict[str, str] = {}
            existing_actas_by_j_opp: dict[str, str] = {}
            existing_actas_by_j: dict[str, str] = {}
            for er in existing_rows:
                if er["opponent"] and er["venue"] and er["location"]:
                    existing_venues[f"{er['location']}|{er['opponent'].upper()}"] = er["venue"]
                j_key = er["jornada"].strip().upper()
                o_key = er["opponent"].strip().upper()
                er_time = (er.get("time") or "").strip()
                if er_time and er_time != "00:00":
                    if j_key and o_key:
                        existing_times_by_j_opp[f"{j_key}|{o_key}"] = er_time
                    if j_key and j_key not in existing_times_by_j:
                        existing_times_by_j[j_key] = er_time
                if er.get("acta_raw"):
                    if j_key and o_key:
                        existing_actas_by_j_opp[f"{j_key}|{o_key}"] = er["acta_raw"]
                    if j_key and j_key not in existing_actas_by_j:
                        existing_actas_by_j[j_key] = er["acta_raw"]

            max_played_j = 0
            for idx, m in enumerate(scraped_matches, start=1):
                m["id"] = team_cfg["id_base"] + idx
                j_key = str(m.get("jornada") or "").strip().upper()
                o_key = str(m.get("opponent") or "").strip().upper()
                if not m.get("time") or m["time"] == "00:00":
                    prev_time = existing_times_by_j_opp.get(f"{j_key}|{o_key}") or existing_times_by_j.get(j_key)
                    if prev_time:
                        m["time"] = prev_time
                if not m["venue"]:
                    key = f"{m['location']}|{m['opponent'].upper()}"
                    m["venue"] = existing_venues.get(key, team_cfg["home_venue"] if m["location"] == "Local" else "Sede por confirmar")
                # Preservar acta previa si el scraping de esta jornada falló o no devolvió encuentros
                if not m.get("acta"):
                    prev_acta = existing_actas_by_j_opp.get(f"{j_key}|{o_key}") or existing_actas_by_j.get(j_key)
                    if prev_acta:
                        m["acta_raw"] = prev_acta
                if m["played"] and m["jornada_num"] > max_played_j:
                    max_played_j = m["jornada_num"]
                lines.append(format_calendar_entry(m) + ",")

            if max_played_j > 0:
                last_jornadas[tname] = max_played_j
        else:
            # Respaldo: mantener exactamente las entradas existentes para este equipo (incluyendo todas sus actas)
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

    # Actualizar pos, ej, eg, ep, pf, pc, pts en mockData.rankings.meta para Balance / Play-Off
    for team_cfg in TEAMS:
        tid = team_cfg["id"]
        tname = team_cfg["team_name"]
        standings = (scraped_by_id.get(tid) or {}).get("standings") or []
        falcons_row = next((r for r in standings if r.get("highlight")), None)
        if not falcons_row:
            continue
        try:
            pos_v = int(falcons_row["pos"])
            ej_v = int(falcons_row["ej"])
            eg_v = int(falcons_row["eg"])
            ep_v = int(falcons_row["ep"])
            pf_v = int(falcons_row["pf"]) if str(falcons_row.get("pf", "")).lstrip("-").isdigit() else 0
            pc_v = int(falcons_row["pc"]) if str(falcons_row.get("pc", "")).lstrip("-").isdigit() else 0
            pts_v = int(falcons_row["pts"])
        except (ValueError, TypeError, KeyError):
            continue

        escaped_tname = re.escape(tname)
        meta_rx = re.compile(rf"('{escaped_tname}'\s*:\s*\{{)([^}}]*?)(\}})")

        def _patch_meta(match_obj: re.Match[str]) -> str:
            body = match_obj.group(2)
            for k, v in (("pos", pos_v), ("ej", ej_v), ("eg", eg_v), ("ep", ep_v), ("pf", pf_v), ("pc", pc_v), ("pts", pts_v)):
                if re.search(rf"\b{k}\s*:", body):
                    body = re.sub(rf"(\b{k}\s*:\s*)-?\d+", rf"\g<1>{v}", body)
                else:
                    body = body.rstrip() + f", {k}: {v}"
            return f"{match_obj.group(1)}{body}{match_obj.group(3)}"

        updated = meta_rx.sub(_patch_meta, updated, count=1)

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

    saved_acta_keys_by_team: dict[str, set[tuple[str, str]]] = {}
    if DATA_JS_PATH.exists():
        existing_by_team = parse_existing_calendar(DATA_JS_PATH.read_text(encoding="utf-8"))
        for tname, rows in existing_by_team.items():
            keys: set[tuple[str, str]] = set()
            for er in rows:
                if er.get("acta_raw"):
                    j_key = str(er.get("jornada") or "").strip().upper()
                    o_key = str(er.get("opponent") or "").strip().upper()
                    if j_key:
                        keys.add((j_key, o_key))
                        if tname != "Primera Nacional Femenina":
                            keys.add((j_key, ""))
            saved_acta_keys_by_team[tname] = keys

    for team_cfg in TEAMS:
        tid = team_cfg["id"]
        tname = team_cfg["team_name"]
        try:
            data = scrape_team(session, team_cfg)
            saved_keys = saved_acta_keys_by_team.get(tname)
            if team_cfg.get("source") == "rfetm" and data["matches"]:
                enrich_rfetm_actas(session, team_cfg, data["matches"], saved_keys)
            elif team_cfg.get("source") == "fctt" and data["matches"]:
                enrich_fctt_actas(session, team_cfg, data["matches"], saved_keys)
            n_st = len(data["standings"])
            n_ma = len(data["matches"])
            n_ac = sum(1 for m in data["matches"] if m.get("acta")) + len(saved_keys or ())
            print(f"[OK] {tname} ({tid}): {n_st} filas clasificación, {n_ma} partidos, {n_ac} actas")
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
