#!/usr/bin/env python3
"""
Motor diario de recopilación y publicación de noticias para Club Falcons Sabadell AE.

Lee las fuentes configuradas en `scripts/fuentes.json` (feeds RSS y portales HTML),
filtra información relevante sobre el club y sus deportistas, evita duplicados frente
a `data/noticias.json`, y redacta crónicas periodísticas en español (opcionalmente con
Google Gemini `gemini-2.5-flash` si está definida `GEMINI_API_KEY`).
"""

from __future__ import annotations

import argparse
import datetime
import difflib
import hashlib
import json
import os
import re
import sys
import unicodedata
from email.utils import parsedate_to_datetime
from pathlib import Path
from typing import Any
from urllib.parse import parse_qsl, urlencode, urljoin, urlparse, urlunparse

import feedparser
import pytz
import requests
from bs4 import BeautifulSoup

ROOT_DIR = Path(__file__).resolve().parents[1]
FUENTES_PATH = ROOT_DIR / "scripts" / "fuentes.json"
NOTICIAS_PATH = ROOT_DIR / "data" / "noticias.json"

MADRID_TZ = pytz.timezone("Europe/Madrid")
REQUEST_TIMEOUT = 20
TITLE_SIMILARITY_THRESHOLD = 0.80
MAX_NEW_ARTICLES_PER_RUN = 10

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36 "
        "FalconsSabadellBot/1.0"
    ),
    "Accept-Language": "ca,es;q=0.9,en;q=0.8",
}

DEFAULT_CATEGORIES = [
    "Torneos FCTT",
    "Ligas y Equipos",
    "Deporte Adaptado",
    "Club y Cantera",
]


def normalize_text(text: str) -> str:
    """Normaliza texto a minúsculas sin tildes ni espacios repetidos."""
    decomposed = unicodedata.normalize("NFD", str(text or ""))
    no_accents = "".join(ch for ch in decomposed if unicodedata.category(ch) != "Mn")
    return re.sub(r"\s+", " ", no_accents).strip().lower()


def clean_html_text(raw_html: str) -> str:
    """Extrae texto plano limpio desde un fragmento HTML."""
    if not raw_html:
        return ""
    soup = BeautifulSoup(raw_html, "html.parser")
    return re.sub(r"\s+", " ", soup.get_text(" ", strip=True)).strip()


def canonicalize_url(url: str) -> str:
    """Normaliza una URL eliminando parámetros de seguimiento y barra final."""
    raw = str(url or "").strip()
    if not raw:
        return ""
    try:
        parsed = urlparse(raw)
        clean_query = [
            (k, v)
            for k, v in parse_qsl(parsed.query, keep_blank_values=False)
            if not k.lower().startswith("utm_") and k.lower() not in {"fbclid", "gclid"}
        ]
        path = parsed.path.rstrip("/") or "/"
        return urlunparse(
            (
                parsed.scheme.lower(),
                parsed.netloc.lower(),
                path,
                "",
                urlencode(clean_query),
                "",
            )
        )
    except Exception:
        return raw.rstrip("/")


def make_article_id(title: str, url: str, date_iso: str) -> str:
    """Genera un identificador determinista tipo slug + hash corto."""
    slug_base = normalize_text(title)
    slug_base = re.sub(r"[^a-z0-9]+", "-", slug_base).strip("-")[:48] or "noticia"
    seed = canonicalize_url(url) or f"{date_iso}|{normalize_text(title)}"
    digest = hashlib.sha1(seed.encode("utf-8")).hexdigest()[:8]
    return f"{slug_base}-{date_iso}-{digest}"


def parse_pub_date(raw_date: str | None, struct_time: Any = None) -> str:
    """Convierte la fecha de una entrada a YYYY-MM-DD en zona Europe/Madrid."""
    if struct_time is not None:
        try:
            dt_utc = datetime.datetime(*struct_time[:6], tzinfo=pytz.UTC)
            return dt_utc.astimezone(MADRID_TZ).strftime("%Y-%m-%d")
        except Exception:
            pass

    if raw_date:
        try:
            dt = parsedate_to_datetime(raw_date)
            if dt.tzinfo is None:
                dt = MADRID_TZ.localize(dt)
            return dt.astimezone(MADRID_TZ).strftime("%Y-%m-%d")
        except Exception:
            m = re.search(r"(\d{4})-(\d{2})-(\d{2})", raw_date)
            if m:
                return f"{m.group(1)}-{m.group(2)}-{m.group(3)}"
            m_dmy = re.search(r"(\d{1,2})[/-](\d{1,2})[/-](\d{4})", raw_date)
            if m_dmy:
                return f"{int(m_dmy.group(3)):04d}-{int(m_dmy.group(2)):02d}-{int(m_dmy.group(1)):02d}"

    return datetime.datetime.now(MADRID_TZ).strftime("%Y-%m-%d")


def load_json_file(path: Path, default: dict[str, Any]) -> dict[str, Any]:
    if not path.exists():
        return default
    with path.open("r", encoding="utf-8") as fh:
        return json.load(fh)


def fetch_rss_candidates(session: requests.Session, source: dict[str, Any]) -> list[dict[str, Any]]:
    """Descarga y parsea entradas desde un feed RSS/Atom."""
    url = source["url"]
    resp = session.get(url, headers=HEADERS, timeout=REQUEST_TIMEOUT)
    resp.raise_for_status()
    parsed = feedparser.parse(resp.content)

    items: list[dict[str, Any]] = []
    for entry in parsed.entries[:30]:
        title = clean_html_text(entry.get("title", ""))
        link = str(entry.get("link", "")).strip()
        summary_raw = ""
        if entry.get("content"):
            summary_raw = entry["content"][0].get("value", "")
        if not summary_raw:
            summary_raw = entry.get("summary", "") or entry.get("description", "")
        excerpt = clean_html_text(summary_raw)
        if not title or not link:
            continue

        image = ""
        for media_key in ("media_content", "media_thumbnail"):
            media_list = entry.get(media_key)
            if isinstance(media_list, list) and media_list and media_list[0].get("url"):
                image = str(media_list[0]["url"])
                break
        if not image and entry.get("enclosures"):
            for enc in entry["enclosures"]:
                if str(enc.get("type", "")).startswith("image/") and enc.get("href"):
                    image = str(enc["href"])
                    break

        date_iso = parse_pub_date(
            entry.get("published") or entry.get("updated"),
            entry.get("published_parsed") or entry.get("updated_parsed"),
        )
        items.append(
            {
                "titulo": title,
                "url": link,
                "extracto": excerpt,
                "fecha": date_iso,
                "imagen": image,
                "fuente_nombre": source.get("nombre", url),
                "requiere_contexto_tt": bool(source.get("requiere_contexto_tt", False)),
            }
        )
    return items


def fetch_html_candidates(session: requests.Session, source: dict[str, Any]) -> list[dict[str, Any]]:
    """Rastrea titulares y enlaces recientes de una página HTML de noticias."""
    url = source["url"]
    resp = session.get(url, headers=HEADERS, timeout=REQUEST_TIMEOUT)
    resp.raise_for_status()
    if not resp.encoding or resp.encoding.lower() == "iso-8859-1":
        resp.encoding = resp.apparent_encoding or "utf-8"

    soup = BeautifulSoup(resp.text, "html.parser")
    items: list[dict[str, Any]] = []
    seen_links: set[str] = set()

    containers = soup.select("article, .post, .noticia, .news-item, .card, .entry")
    nodes = containers[:35] if containers else soup.find_all(["h2", "h3"], limit=35)

    for node in nodes:
        link_el = node if node.name == "a" else node.find("a", href=True)
        if not link_el:
            parent_a = node.find_parent("a", href=True)
            link_el = parent_a
        if not link_el or not link_el.get("href"):
            continue

        full_url = urljoin(url, str(link_el["href"]).strip())
        canon = canonicalize_url(full_url)
        if not canon or canon in seen_links or canon == canonicalize_url(url):
            continue

        heading = node.find(["h1", "h2", "h3", "h4"]) or link_el
        title = clean_html_text(heading.get_text(" "))
        if len(title) < 12:
            continue

        seen_links.add(canon)
        p_el = node.find("p")
        excerpt = clean_html_text(p_el.get_text(" ")) if p_el else ""
        if excerpt == title:
            excerpt = ""

        time_el = node.find("time")
        date_raw = (time_el.get("datetime") or time_el.get_text(" ")) if time_el else ""
        date_iso = parse_pub_date(date_raw)

        img_el = node.find("img", src=True)
        image = urljoin(url, str(img_el["src"])) if img_el else ""

        items.append(
            {
                "titulo": title,
                "url": full_url,
                "extracto": excerpt,
                "fecha": date_iso,
                "imagen": image,
                "fuente_nombre": source.get("nombre", url),
                "requiere_contexto_tt": bool(source.get("requiere_contexto_tt", False)),
            }
        )

    return items


def is_relevant_candidate(candidate: dict[str, Any], cfg: dict[str, Any]) -> bool:
    """Determina si una noticia pertenece al Club Falcons Sabadell AE o su ámbito directo."""
    haystack = normalize_text(f"{candidate.get('titulo', '')} {candidate.get('extracto', '')}")
    if not haystack:
        return False

    club_kws = [normalize_text(k) for k in cfg.get("palabras_clave_club", []) if k]
    context_kws = [normalize_text(k) for k in cfg.get("palabras_clave_contexto", []) if k]

    # Coincidencia directa con el club o con alguno de sus jugadores
    if any(kw in haystack for kw in club_kws):
        return True

    # En medios locales generalistas exigimos vínculo conjunto Sabadell + tenis de mesa / FCTT
    if candidate.get("requiere_contexto_tt"):
        has_tt = any(kw in haystack for kw in ("tennis taula", "tenis de mesa", "fctt", "rfetm"))
        has_sabadell = "sabadell" in haystack
        return has_tt and has_sabadell

    # En webs federativas (FCTT/RFETM), aceptar noticias de Sabadell o competiciones clave
    if any(kw in haystack for kw in context_kws) and ("sabadell" in haystack or "falcons" in haystack):
        return True

    return False


def is_duplicate(candidate: dict[str, Any], existing_articles: list[dict[str, Any]]) -> bool:
    """Comprueba duplicados por URL canónica, ID o similitud de titular."""
    cand_url = canonicalize_url(candidate.get("url", ""))
    cand_title = normalize_text(candidate.get("titulo", ""))
    cand_id = make_article_id(candidate.get("titulo", ""), candidate.get("url", ""), candidate.get("fecha", ""))

    for existing in existing_articles:
        if cand_id and existing.get("id") == cand_id:
            return True
        ex_url = canonicalize_url(existing.get("fuente_url", ""))
        if cand_url and ex_url and cand_url == ex_url:
            return True
        ex_title = normalize_text(existing.get("titulo", ""))
        if cand_title and ex_title:
            if cand_title == ex_title:
                return True
            ratio = difflib.SequenceMatcher(None, cand_title, ex_title).ratio()
            if ratio >= TITLE_SIMILARITY_THRESHOLD:
                return True
    return False


def infer_category(text: str, valid_categories: list[str]) -> str:
    """Asigna una categoría válida por heurística de palabras clave."""
    norm = normalize_text(text)
    if any(k in norm for k in ("adaptat", "adaptado", "paralimpic", "discapacit", "peu", "cadira")):
        if "Deporte Adaptado" in valid_categories:
            return "Deporte Adaptado"
    if any(k in norm for k in ("lliga", "liga", "jornada", "nacional", "preferente", "divisio d'honor", "veterans")):
        if "Ligas y Equipos" in valid_categories:
            return "Ligas y Equipos"
    if any(k in norm for k in ("escola", "escuela", "cantera", "base", "entrenament", "campus", "inscripc")):
        if "Club y Cantera" in valid_categories:
            return "Club y Cantera"
    return "Torneos FCTT" if "Torneos FCTT" in valid_categories else valid_categories[0]


def format_article_fallback(candidate: dict[str, Any], valid_categories: list[str]) -> dict[str, Any]:
    """Formatea limpiamente un artículo sin depender de IA externa."""
    title = candidate["titulo"]
    excerpt = candidate.get("extracto") or (
        f"Información publicada por {candidate['fuente_nombre']} sobre la actualidad del tenis de mesa relacionada con el Club Falcons Sabadell AE."
    )
    if len(excerpt) > 220:
        resumen = excerpt[:217].rsplit(" ", 1)[0] + "..."
    else:
        resumen = excerpt

    contenido = (
        f"{excerpt}\n\n"
        f"• Fuente informativa: {candidate['fuente_nombre']}\n"
        f"• Fecha de publicación detectada: {candidate['fecha']}\n\n"
        "Puedes consultar todos los detalles completos en el enlace oficial de la noticia."
    )
    categoria = infer_category(f"{title} {excerpt}", valid_categories)
    return {
        "titulo": title,
        "categoria": categoria,
        "resumen": resumen,
        "contenido": contenido,
        "etiquetas": ["Falcons Sabadell", "Tenis de Mesa", categoria],
    }


def rewrite_with_gemini(
    candidate: dict[str, Any],
    valid_categories: list[str],
    api_key: str,
) -> dict[str, Any] | None:
    """Usa Google Gemini (google-genai, gemini-2.5-flash) para redactar una crónica en español."""
    try:
        from google import genai  # type: ignore
    except ImportError as exc:
        print(f"  [WARN] SDK google-genai no disponible ({exc}); se usa formato estándar.")
        return None

    prompt = (
        "Eres redactor deportivo del Club Falcons Sabadell AE (tenis de mesa, Sabadell).\n"
        "Transforma la siguiente información en una crónica periodística breve, atractiva y rigurosa en español.\n"
        "No inventes marcadores ni nombres que no aparezcan en el texto original.\n"
        f"Categorías válidas (elige exactamente UNA): {', '.join(valid_categories)}.\n\n"
        f"Titular original: {candidate.get('titulo', '')}\n"
        f"Fuente: {candidate.get('fuente_nombre', '')}\n"
        f"Fecha: {candidate.get('fecha', '')}\n"
        f"Extracto original: {candidate.get('extracto', '')}\n\n"
        "Responde EXCLUSIVAMENTE con un objeto JSON válido con estas claves:\n"
        '{\n'
        '  "titulo": "Titular periodístico en español",\n'
        '  "categoria": "Una de las categorías válidas",\n'
        '  "resumen": "Resumen de 1 o 2 frases (máx. 220 caracteres)",\n'
        '  "contenido": "Crónica de 2-3 párrafos separados por \\n\\n",\n'
        '  "etiquetas": ["Etiqueta 1", "Etiqueta 2", "Etiqueta 3"]\n'
        '}'
    )

    try:
        client = genai.Client(api_key=api_key)
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
        )
        raw_text = (getattr(response, "text", None) or "").strip()
        # Limpiar posibles bloques markdown ```json ... ```
        raw_text = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw_text, flags=re.IGNORECASE | re.DOTALL).strip()
        data = json.loads(raw_text)

        cat = str(data.get("categoria", "")).strip()
        if cat not in valid_categories:
            cat = infer_category(f"{data.get('titulo', '')} {data.get('contenido', '')}", valid_categories)

        etiquetas = data.get("etiquetas")
        if not isinstance(etiquetas, list) or not etiquetas:
            etiquetas = ["Falcons Sabadell", "Tenis de Mesa", cat]

        return {
            "titulo": str(data.get("titulo") or candidate["titulo"]).strip(),
            "categoria": cat,
            "resumen": str(data.get("resumen") or "").strip(),
            "contenido": str(data.get("contenido") or "").strip(),
            "etiquetas": [str(t).strip() for t in etiquetas[:6] if str(t).strip()],
        }
    except Exception as exc:
        print(f"  [WARN] Error al redactar con Gemini ({exc}); se usa formato estándar.")
        return None


def main() -> int:
    parser = argparse.ArgumentParser(description="Actualizador diario de noticias AE Falcons Sabadell")
    parser.add_argument("--dry-run", action="store_true", help="Ejecuta el rastreo sin modificar data/noticias.json")
    args = parser.parse_args()

    now_madrid = datetime.datetime.now(MADRID_TZ)
    print(f"=== Falcons Sabadell Noticias ({now_madrid.strftime('%Y-%m-%d %H:%M %Z')}) ===")

    try:
        cfg = load_json_file(FUENTES_PATH, {})
    except Exception as exc:
        print(f"[ERROR] No se pudo leer {FUENTES_PATH}: {exc}")
        return 1

    valid_categories = cfg.get("categorias_validas") or DEFAULT_CATEGORIES
    sources = cfg.get("fuentes") or []

    try:
        db = load_json_file(
            NOTICIAS_PATH,
            {"club": "Club Falcons Sabadell AE", "ultima_actualizacion": "", "total_noticias": 0, "noticias": []},
        )
    except Exception as exc:
        print(f"[ERROR] No se pudo leer {NOTICIAS_PATH}: {exc}")
        return 1

    existing_articles: list[dict[str, Any]] = list(db.get("noticias") or [])
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if gemini_key:
        print("[INFO] GEMINI_API_KEY detectada: redacción asistida con gemini-2.5-flash activada.")
    else:
        print("[INFO] Sin GEMINI_API_KEY: se usará formateo determinista estándar.")

    session = requests.Session()
    candidates: list[dict[str, Any]] = []

    for src in sources:
        src_name = src.get("nombre", src.get("url", "Fuente"))
        src_type = str(src.get("tipo", "rss")).lower()
        try:
            fetched = (
                fetch_rss_candidates(session, src)
                if src_type == "rss"
                else fetch_html_candidates(session, src)
            )
            relevant = [c for c in fetched if is_relevant_candidate(c, cfg)]
            print(f"[OK] {src_name}: {len(fetched)} entradas leídas, {len(relevant)} relevantes.")
            candidates.extend(relevant)
        except Exception as exc:
            print(f"[WARN] Fallo consultando {src_name}: {exc}")

    added_articles: list[dict[str, Any]] = []
    for cand in candidates:
        if len(added_articles) >= MAX_NEW_ARTICLES_PER_RUN:
            break
        if is_duplicate(cand, existing_articles + added_articles):
            continue

        formatted = rewrite_with_gemini(cand, valid_categories, gemini_key) if gemini_key else None
        if not formatted or not formatted.get("resumen") or not formatted.get("contenido"):
            formatted = format_article_fallback(cand, valid_categories)

        article_id = make_article_id(formatted["titulo"], cand["url"], cand["fecha"])
        img_url = cand.get("imagen", "")
        new_article = {
            "id": article_id,
            "fecha": cand["fecha"],
            "categoria": formatted["categoria"],
            "titulo": formatted["titulo"],
            "resumen": formatted["resumen"],
            "contenido": formatted["contenido"],
            "imagen": img_url,
            "imagenes": [img_url] if img_url else [],
            "etiquetas": formatted["etiquetas"],
            "fuente_nombre": cand["fuente_nombre"],
            "fuente_url": cand["url"],
        }
        added_articles.append(new_article)
        print(f"  [+] Nueva noticia preparada: {new_article['titulo']}")

    all_articles = existing_articles + added_articles
    all_articles.sort(key=lambda item: str(item.get("fecha", "")), reverse=True)

    if args.dry_run:
        print(f"[DRY-RUN] Nuevas noticias detectadas: {len(added_articles)}. No se escribió en disco.")
        return 0

    db["club"] = db.get("club") or "Club Falcons Sabadell AE"
    db["ultima_actualizacion"] = now_madrid.isoformat(timespec="seconds")
    db["total_noticias"] = len(all_articles)
    db["noticias"] = all_articles

    NOTICIAS_PATH.parent.mkdir(parents=True, exist_ok=True)
    with NOTICIAS_PATH.open("w", encoding="utf-8", newline="\n") as fh:
        json.dump(db, fh, ensure_ascii=False, indent=2)
        fh.write("\n")

    print(f"Resumen: +{len(added_articles)} noticias nuevas. Total actual: {len(all_articles)}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
