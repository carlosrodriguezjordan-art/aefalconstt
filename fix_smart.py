import codecs
import re

file_path = "C:/Users/acer/.gemini/antigravity/scratch/ae-falcons/teams.html"
with codecs.open(file_path, "r", "utf-8") as f:
    content = f.read()

seg_b_idx = content.find("<!-- SEGUNDA B (Grup 2) -->")
ter_a_idx = content.find("<!-- TERCERA A (Grup 1) -->")
ter_b_idx = content.find("<!-- TERCERA B (Grup 1) -->")
qua_a_idx = content.find("<!-- CUARTA A (Grup 6) -->")

seg_b_content = content[seg_b_idx:ter_a_idx]
ter_b_content = content[ter_b_idx:qua_a_idx]
qua_a_content = content[qua_a_idx:]

def get_grid_content(section):
    parts = section.split('<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;">')
    if len(parts) < 2: return ""
    rest = parts[1]
    div_count = 1
    for i in range(len(rest)):
        if rest[i:i+4] == '<div': div_count += 1
        elif rest[i:i+5] == '</div': div_count -= 1
        if div_count == 0: return rest[:i]
    return ""

def replace_grid(section, new_cards):
    parts = section.split('<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;">')
    pre = parts[0] + '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;">\n'
    rest = parts[1]
    div_count = 1
    end_idx = 0
    for i in range(len(rest)):
        if rest[i:i+4] == '<div': div_count += 1
        elif rest[i:i+5] == '</div': div_count -= 1
        if div_count == 0:
            end_idx = i
            break
    return pre + new_cards + rest[end_idx:]

dummy_cards = get_grid_content(qua_a_content)

matches = [
    (1, "27/09/25", "Visitante", "CC SANTS", "2-4", "#4CAF50", "white", "bold"),
    (2, "05/10/25", "Local", "ÀNECBLAU - TT JOVES CTDFELS", "4-3", "#4CAF50", "white", "bold"),
    (3, "19/10/25", "Visitante", "CTT ELS AMICS TERRASSA 'B'", "2-4", "#4CAF50", "white", "bold"),
    (4, "26/10/25", "Local", "CTT VALLS DE TORROELLA", "6-0", "#4CAF50", "white", "bold"),
    (5, "02/11/25", "Visitante", "EL CENTRE", "1-5", "#4CAF50", "white", "bold"),
    (6, "09/11/25", "Visitante", "CTT RUBI", "4-2", "#f44336", "white", "bold"),
    (7, "15/11/25", "Local", "CTT CASTELLDEFELS", "6-0", "#4CAF50", "white", "bold"),
    (8, "23/11/25", "Visitante", "TT PARETS", "2-4", "#4CAF50", "white", "bold"),
    (9, "30/11/25", "Local", "DECATLON BADALONA", "2-4", "#f44336", "white", "bold"),
    (10, "13/12/25", "Visitante", "CTT LA UNIÓ 'B'", "0-6", "#4CAF50", "white", "bold"),
    (11, "11/01/26", "Local", "CTT BARCELONA", "6-0", "#4CAF50", "white", "bold"),
    (12, "18/01/26", "Local", "CC SANTS", "5-1", "#4CAF50", "white", "bold"),
    (13, "25/01/26", "Visitante", "ÀNECBLAU - TT JOVES CTDFELS", "1-5", "#4CAF50", "white", "bold"),
    (14, "01/02/26", "Local", "CTT ELS AMICS TERRASSA 'B'", "6-0", "#4CAF50", "white", "bold"),
    (15, "07/02/26", "Visitante", "CTT VALLS DE TORROELLA", "1-5", "#4CAF50", "white", "bold"),
    (16, "28/02/26", "Local", "EL CENTRE", "2-4", "#f44336", "white", "bold"),
    (17, "22/03/26", "Local", "CTT RUBI", "-", "#999", "white", "bold", "#555"),
    (18, "12/04/26", "Visitante", "CTT CASTELLDEFELS", "-", "#999", "white", "bold", "#555"),
    (19, "19/04/26", "Local", "TT PARETS", "-", "#999", "white", "bold", "#555"),
    (20, "26/04/26", "Visitante", "DECATLON BADALONA", "-", "#999", "white", "bold", "#555"),
    (21, "03/05/26", "Local", "CTT LA UNIÓ 'B'", "-", "#999", "white", "bold", "#555"),
    (22, "10/05/26", "Visitante", "CTT BARCELONA", "-", "#999", "white", "bold", "#555")
]

terb_cards = ""
for m in matches:
    jornada, date, loc, rival, score, color, tcolor, fweight = m[:8]
    bcolor = m[8] if len(m)>8 else color
    card = f'''                        <div class="card" style="padding: 15px; border-left: 4px solid {bcolor}; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada {jornada} • {date}</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">{loc}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: {tcolor}; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">{rival}</strong>
                                <span style="font-size: 1.2rem; font-weight: {fweight}; color: {color}; white-space: nowrap;">{score}</span>
                            </div>
                        </div>\n'''
    terb_cards += card

seg_b_fixed = replace_grid(seg_b_content, dummy_cards)
ter_b_fixed = replace_grid(ter_b_content, terb_cards)
ter_b_fixed = ter_b_fixed.replace("Calendario y Resultados (Simulado)", "Calendario y Resultados")
ter_b_fixed = ter_b_fixed.replace('span class="text-gray" style="font-size: 0.85rem;">Partidos</span>', '<span class="text-gray" style="font-size: 0.85rem;">Partidos Tercera B Grup 1</span>', 1)

content = content.replace(seg_b_content, seg_b_fixed, 1)
content = content.replace(ter_b_content, ter_b_fixed, 1)

with codecs.open(file_path, "w", "utf-8") as f:
    f.write(content)
print("Fix successfully applied!")
