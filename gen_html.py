import json
import os

data = [
    ("Jornada 1", "27/09/25", "CN MATARÓ", "Visitante", "1-5", "Pérdida"),
    ("Jornada 2", "05/10/25", "RIPOLLET MULTI ESPAI", "Local", "4-2", "Victoria"),
    ("Jornada 3", "19/10/25", "ATT PREMIÀ DE MAR", "Visitante", "2-4", "Pérdida"),
    ("Jornada 4", "25/10/25", "CTT SANT QUIRZE DEL VALLÈS", "Local", "3-4", "Pérdida"),
    ("Jornada 5", "02/11/25", "EL CENTRE", "Visitante", "2-4", "Pérdida"),
    ("Jornada 6", "08/11/25", "CTT ATENEU 1882", "Visitante", "4-2", "Victoria"),
    ("Jornada 7", "16/11/25", "GIRBAU VIC TT", "Local", "3-4", "Pérdida"),
    ("Jornada 8", "22/11/25", "CTT ATC MOLINS DE REI", "Visitante", "0-6", "Pérdida"),
    ("Jornada 9", "30/11/25", "TT L'HOSPITALET 'B'", "Local", "0-6", "Pérdida"),
    ("Jornada 10", "14/12/25", "CTT CARDEDEU EIG", "Visitante", "2-4", "Pérdida"),
    ("Jornada 11", "11/01/26", "AGRUPACIÓ CONGRÉS", "Local", "4-2", "Victoria"),
    ("Jornada 12", "18/01/26", "CN MATARÓ", "Local", "3-4", "Pérdida"),
    ("Jornada 13", "25/01/26", "RIPOLLET MULTI ESPAI", "Visitante", "2-4", "Pérdida"),
    ("Jornada 14", "01/02/26", "ATT PREMIÀ DE MAR", "Local", "2-4", "Pérdida"),
    ("Jornada 15", "07/02/26", "CTT SANT QUIRZE DEL VALLÈS", "Visitante", "4-2", "Victoria"),
    ("Jornada 16", "01/03/26", "EL CENTRE", "Local", "4-2", "Victoria"),
    ("Jornada 17", "22/03/26", "CTT ATENEU 1882", "Local", "-", "Pendiente"),
]

html = """
                <div class="matches-section" style="margin-top: 50px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; padding-bottom: 10px; margin-bottom: 20px;">
                        <h3 class="font-heading" style="margin: 0;">Calendario y Resultados</h3>
                        <span class="text-gray" style="font-size: 0.85rem;">Extraídos del último boletín de la RTBTT</span>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;">
"""

for j, d, opp, loc, res, status in data:
    if status == "Victoria":
        border = "#4CAF50"
        res_color = "#4CAF50"
    elif status == "Pérdida":
        border = "#f44336"
        res_color = "#f44336"
    else:
        border = "#555"
        res_color = "#999"
    
    html += f"""
                        <div class="card" style="padding: 15px; border-left: 4px solid {border}; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>{j} • {d}</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">{loc}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">{opp}</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: {res_color}; white-space: nowrap;">{res}</span>
                            </div>
                        </div>"""

html += """
                    </div>
                </div>
"""

with open(r"C:\Users\acer\.gemini\antigravity\scratch\ae-falcons\html_fragment.html", "w", encoding="utf-8") as f:
    f.write(html)
