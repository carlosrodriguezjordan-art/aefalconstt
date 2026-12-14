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

import argparse
import datetime
import html
import json
import os
import re
import sys
import unicodedata
from pathlib import Path
from typing import Any
from urllib.parse import urljoin
from zoneinfo import ZoneInfo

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

VETERAN_TEAM_IDS = {"vet3b", "vet4c"}


def now_madrid() -> datetime.datetime:
    try:
        return datetime.datetime.now(ZoneInfo("Europe/Madrid"))
    except Exception:
        return datetime.datetime.now(datetime.timezone.utc)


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


def normalize_team_key(name: str) -> str:
    """Normaliza el nombre de un equipo para deduplicar filas (sin tildes, espacios colapsados, mayúsculas)."""
    txt = unicodedata.normalize("NFD", str(name or ""))
    txt = "".join(ch for ch in txt if unicodedata.category(ch) != "Mn")
    txt = (
        txt.replace("’", "'")
        .replace("‘", "'")
        .replace("´", "'")
        .replace("“", '"')
        .replace("”", '"')
    )
    return re.sub(r"\s+", " ", txt).strip().upper()


def _parse_int_stat(val: Any) -> int | None:
    s = str(val or "").strip()
    return int(s) if re.fullmatch(r"-?\d+", s) else None


def deduplicate_standings(rows: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Fusiona equipos duplicados en la clasificación (p. ej. doble ID en FCTT) y recalcula posiciones."""
    merged_by_key: dict[str, dict[str, Any]] = {}
    order: list[str] = []
    merged_any = False

    for idx, r in enumerate(rows):
        key = normalize_team_key(r.get("team", ""))
        if not key:
            continue
        if key not in merged_by_key:
            item = dict(r)
            item["_orig_idx"] = idx
            merged_by_key[key] = item
            order.append(key)
            continue

        merged_any = True
        existing = merged_by_key[key]
        for stat_k in ("ej", "eg", "ep", "pf", "pc", "pts"):
            a = _parse_int_stat(existing.get(stat_k))
            b = _parse_int_stat(r.get(stat_k))
            if a is not None and b is not None:
                existing[stat_k] = str(a + b)
            elif b is not None:
                existing[stat_k] = str(b)
        existing["highlight"] = bool(existing.get("highlight") or r.get("highlight"))
        # Preferir la variante que conserva caracteres acentuados si difieren solo en tildes
        cand_name = clean_text(str(r.get("team", "")))
        if len(cand_name.encode("utf-8")) > len(str(existing.get("team", "")).encode("utf-8")):
            existing["team"] = cand_name

    if not merged_any:
        return rows

    merged_list = [merged_by_key[k] for k in order]
    merged_list.sort(
        key=lambda r: (
            -(_parse_int_stat(r.get("pts")) or 0),
            -((_parse_int_stat(r.get("pf")) or 0) - (_parse_int_stat(r.get("pc")) or 0)),
            -(_parse_int_stat(r.get("pf")) or 0),
            r.get("_orig_idx", 0),
        )
    )
    for pos, r in enumerate(merged_list, start=1):
        r["pos"] = pos
        r.pop("_orig_idx", None)
    return merged_list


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
            standings = deduplicate_standings(parsed_rows)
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
                tm = re.search(r"(\d{1,2}:\d{2})", c)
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


def _norm_cmp(s: str) -> str:
    txt = unicodedata.normalize("NFD", str(s or ""))
    txt = "".join(ch for ch in txt if unicodedata.category(ch) != "Mn")
    return re.sub(r"\s+", " ", txt).strip().upper()


def _clean_player_cell(raw_text: str, td_el: Any) -> tuple[str, str]:
    """Extrae (nombre_limpio, licencia) de una celda de jugador en RFETM o FCTT."""
    lic = ""
    if td_el is not None:
        for a in td_el.find_all("a", href=True):
            href = a.get("href", "")
            lm = re.search(r"(?:jugador|codi_jugador)=(\d+)", href)
            if lm:
                lic = lm.group(1)
                break
    txt = clean_text(raw_text)
    if not lic:
        lm_txt = re.search(r"Lic:\s*(\d+)", txt, re.IGNORECASE)
        if lm_txt:
            lic = lm_txt.group(1)
    name = re.sub(r"^Lic:\s*\d+\s*", "", txt, flags=re.IGNORECASE).strip()
    return name, lic


def parse_embedded_acta_table(
    table: Any,
    team_cfg: dict[str, Any],
    match_info: dict[str, Any],
    arbitro: str = "",
) -> dict[str, Any] | None:
    """Parser unificado para tablas de acta de 11 columnas (RFETM y FCTT), normalizadas a Falcons."""
    trs = table.find_all("tr")
    if len(trs) < 2:
        return None

    hdr = [clean_text(c.get_text()) for c in trs[0].find_all(["th", "td"])]
    if len(hdr) < 9:
        return None

    local_team = hdr[1]
    away_team = hdr[3]
    falcons_regex = team_cfg["falcons_regex"]
    falcons_is_left = is_falcons(local_team, falcons_regex)
    falcons_is_right = is_falcons(away_team, falcons_regex)
    if falcons_is_left == falcons_is_right:
        return None

    table_opp = away_team if falcons_is_left else local_team
    expected_opp = _norm_cmp(match_info.get("opponent") or "")
    norm_table_opp = _norm_cmp(table_opp)
    if expected_opp and norm_table_opp:
        if expected_opp[:10] not in norm_table_opp and norm_table_opp[:10] not in expected_opp:
            return None

    al_f: list[dict[str, str]] = []
    al_r: list[dict[str, str]] = []
    encuentros: list[dict[str, Any]] = []
    total_sf = total_sr = total_pf = total_pr = 0

    for tr in trs[1:]:
        tds = tr.find_all("td")
        if len(tds) < 9:
            continue
        cells = [clean_text(td.get_text(" ")) for td in tds]
        parciales_raw = [c for c in cells[4:9] if re.fullmatch(r"\d{1,2}\s*-\s*\d{1,2}", c)]
        if len(parciales_raw) < 3:
            continue

        letter_l = cells[0].strip()
        letter_a = cells[2].strip()
        name_l, lic_l = _clean_player_cell(cells[1], tds[1])
        name_a, lic_a = _clean_player_cell(cells[3], tds[3])

        is_doubles = bool(
            re.search(r"^(?:D|Db)$", letter_l, re.IGNORECASE)
            or re.search(r"^(?:D|Db)$", letter_a, re.IGNORECASE)
            or re.search(r"(?:DOBLES|/)", f"{name_l} {name_a}", re.IGNORECASE)
        )

        f_name, f_lic, f_letter = (name_a, lic_a, letter_a) if falcons_is_right else (name_l, lic_l, letter_l)
        r_name, r_lic, r_letter = (name_l, lic_l, letter_l) if falcons_is_right else (name_a, lic_a, letter_a)

        if not is_doubles:
            if f_name and not any(p["nombre"] == f_name for p in al_f):
                al_f.append({"letra": f_letter, "licencia": f_lic, "nombre": f_name})
            if r_name and not any(p["nombre"] == r_name for p in al_r):
                al_r.append({"letra": r_letter, "licencia": r_lic, "nombre": r_name})

        j_falcons = f"{f_name} ({f_letter})" if (f_letter and not is_doubles and f_name) else f_name
        j_rival = f"{r_name} ({r_letter})" if (r_letter and not is_doubles and r_name) else r_name

        parciales: list[str] = []
        sf = sr = 0
        for p_raw in parciales_raw[:5]:
            a_s, b_s = re.split(r"\s*-\s*", p_raw)
            a_v, b_v = int(a_s), int(b_s)
            pf, pr = (b_v, a_v) if falcons_is_right else (a_v, b_v)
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
        return None

    loc_str = str(match_info.get("location") or "").strip().lower()
    if loc_str == "local":
        falcons_is_home = True
    elif loc_str == "visitante":
        falcons_is_home = False
    else:
        falcons_is_home = falcons_is_left

    condicion = "Local" if falcons_is_home else "Visitante"
    acc_l = acc_v = 0
    for enc in encuentros:
        f_won = enc["sets_falcons"] > enc["sets_rival"]
        if (f_won and falcons_is_home) or (not f_won and not falcons_is_home):
            acc_l += 1
        else:
            acc_v += 1
        enc["marcador_acumulado"] = f"{acc_l} - {acc_v}"

    falcons_club_name = local_team if falcons_is_left else away_team
    rival_club_name = away_team if falcons_is_left else local_team
    home_out = falcons_club_name if falcons_is_home else rival_club_name
    away_out = rival_club_name if falcons_is_home else falcons_club_name
    return {
        "categoria": f"{team_cfg['team_name']} - {team_cfg['group_label']}",
        "temporada": "2026-2027",
        "equipo": falcons_club_name,
        "jornada": match_info["jornada_num"],
        "fecha": match_info["date"],
        "hora": match_info["time"],
        "pabellon": match_info["venue"],
        "condicion": condicion,
        "local": home_out,
        "visitante": away_out,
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
    """Recorre &jornada=1..N en RFETM y parsea las tablas de acta incrustadas (<table class='table table-bordered'>)."""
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
            for tbl in jsoup.select("table.table.table-bordered"):
                parent_tr = tbl.find_parent("tr")
                meta_txt = ""
                if parent_tr and parent_tr.find_next_sibling("tr"):
                    meta_txt = clean_text(parent_tr.find_next_sibling("tr").get_text(" "))
                else:
                    meta_txt = clean_text((tbl.find_parent("table") or tbl).get_text(" "))
                arb_m = re.search(
                    r"[ÁA]rbitro[:\s]+([A-ZÀ-ÿa-z\s.,'-]{3,60}?)(?:\s{2,}|Lugar|Jornada|$)",
                    meta_txt,
                    re.IGNORECASE,
                )
                arbitro = clean_text(arb_m.group(1)) if arb_m else ""
                acta = parse_embedded_acta_table(tbl, team_cfg, m, arbitro=arbitro)
                if acta:
                    m["acta"] = acta
                    break
        except Exception as exc:
            print(f"  [WARN] Error buscando acta RFETM J{j_num} ({team_cfg['id']}): {exc}")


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
    soup_cache: dict[int, BeautifulSoup] = {}
    for m in matches:
        if not m.get("played") or _match_has_saved_acta(m, saved_acta_keys):
            continue
        j_num = m["jornada_num"]
        j_url = f"{base_url}?jornada={j_num}"
        try:
            if j_num not in soup_cache:
                soup_cache[j_num] = fetch_soup(session, j_url)
            jsoup = soup_cache[j_num]
            for tbl in jsoup.select("table.match-results-table"):
                card = tbl.find_parent("div", class_="match-container") or tbl.find_parent(["div", "article", "section"]) or tbl
                card_txt = clean_text(card.get_text(" "))
                if not is_falcons(card_txt, team_cfg["falcons_regex"]):
                    continue
                arb_m = re.search(
                    r"[ÀÁA]rbitre[:\s]+([A-ZÀ-ÿa-z\s.,'-]{3,60}?)(?:\s{2,}|Terreny|Descarregar|$)",
                    card_txt,
                    re.IGNORECASE,
                )
                arbitro = clean_text(arb_m.group(1)) if arb_m else ""
                acta = parse_embedded_acta_table(tbl, team_cfg, m, arbitro=arbitro)
                if acta:
                    m["acta"] = acta
                    break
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


def _extract_js_field(raw_obj: str, field: str) -> str:
    """Extrae una propiedad string de un objeto JS respetando apóstrofes o comillas escapadas."""
    m = re.search(rf"\b{field}\s*:\s*'((?:\\.|[^'\\])*)'", raw_obj)
    if m:
        return m.group(1).replace("\\'", "'").replace("\\\\", "\\")
    m = re.search(rf'\b{field}\s*:\s*"((?:\\.|[^"\\])*)"', raw_obj)
    if m:
        return m.group(1).replace('\\"', '"').replace("\\\\", "\\")
    return ""


def parse_existing_calendar(data_js: str) -> dict[str, list[dict[str, Any]]]:
    """Extrae los partidos existentes en js/data.js (una línea o multilínea) agrupados por equipo para respaldo y preservación de actas."""
    by_team: dict[str, list[dict[str, Any]]] = {}
    m = re.search(r"const\s+defaultCalendar\s*=\s*\[(.*?)\n\];", data_js, re.DOTALL)
    if not m:
        return by_team

    for raw_obj in _extract_top_level_objects(m.group(1)):
        team_name = _extract_js_field(raw_obj, "team")
        if not team_name:
            continue
        acta_raw = _extract_acta_raw(raw_obj)
        by_team.setdefault(team_name, []).append(
            {
                "raw": raw_obj,
                "jornada": _extract_js_field(raw_obj, "jornada"),
                "time": _extract_js_field(raw_obj, "time"),
                "opponent": _extract_js_field(raw_obj, "opponent"),
                "location": _extract_js_field(raw_obj, "location"),
                "venue": _extract_js_field(raw_obj, "venue"),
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
        existing_rows = existing_by_team.get(tname, [])
        partial_scrape = bool(scraped_matches) and len(existing_rows) >= 6 and len(scraped_matches) < len(existing_rows) // 2
        if partial_scrape:
            print(f"  [WARN] {tname}: scraping parcial ({len(scraped_matches)} vs {len(existing_rows)}), se conservan los partidos existentes.")
        if scraped_matches and not partial_scrape:
            # Conservar direcciones de sede, horas reales y actas previas si el scraper no pudo obtenerlas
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
                    if j_key and tname != "Primera Nacional Femenina" and j_key not in existing_actas_by_j:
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
        today_tag = now_madrid().strftime("%Y%m%d-%H%M")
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
                r"[ \t]*<tbody>.*?</tbody>",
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
                r'(<div\s+style="display:\s*grid;\s*grid-template-columns:[^"]*">).*?(?=(?:\s*<!--.*?-->)?\s*$)',
                lambda m_obj: (
                    f"{m_obj.group(1)}\n{cards_html}\n"
                    f"                    </div>\n"
                    f"                </div>\n"
                    f"            </div>"
                ),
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


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Actualizador de resultados, clasificaciones y actas para AE Falcons Sabadell."
    )
    parser.add_argument(
        "--only-veterans",
        action="store_true",
        help="Actualiza únicamente 3ª B de Veteranos y 4ª C de Veteranos dejando intactos los demás equipos.",
    )
    args = parser.parse_args(argv)

    target_teams = [t for t in TEAMS if t["id"] in VETERAN_TEAM_IDS] if args.only_veterans else TEAMS
    mode_label = (
        "solo Veteranos (3ª B de Veteranos, 4ª C de Veteranos)"
        if args.only_veterans
        else f"completa ({len(target_teams)} equipos)"
    )
    print(f"=== Actualización semanal AE Falcons (Temporada 2026-2027) — Modo: {mode_label} ===")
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

    for team_cfg in target_teams:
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
            n_ac = sum(1 for m in data["matches"] if m.get("acta") or _match_has_saved_acta(m, saved_keys))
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
