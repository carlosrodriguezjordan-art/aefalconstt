import os

filepath = "next.html"
with open(filepath, "r", encoding="utf-8") as f:
    lines = f.readlines()

# We know the block is precisely on lines 121-124 (1-indexed), so in list it's indices 120-123.
target_block = """                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;">
            <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;"><span>Concentración 6 • 18/04/2026 10:00</span><span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span></div>
                <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">Lluïsos de Gràcia</strong><span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span></div>
            </div>
            <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;"><span>Concentración 6 • 18/04/2026 12:00</span><span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span></div>
                <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT Vilassar B</strong><span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span></div>
            </div>
            <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;"><span>Concentración 6 • 18/04/2026 16:00</span><span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span></div>
                <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">El Centre-NYX</strong><span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span></div>
            </div>
        </div>
"""

new_lines = lines[:120] + [target_block] + lines[124:]

with open(filepath, "w", encoding="utf-8") as f:
    f.writelines(new_lines)
    
print("Replaced lines 121-124 in next.html")
