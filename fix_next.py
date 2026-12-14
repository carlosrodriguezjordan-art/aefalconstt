import os
import re

files = ["teams.html", "next.html", "next_test.html"]

target_block = """<div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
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
            </div>"""

for filepath in files:
    if os.path.exists(filepath):
        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()

        # Fix the remaining encoding issues just in case
        content = content.replace("LluÃ¯sos de GrÃ cia", "Lluïsos de Gràcia")
        
        # In next.html and next_test.html, we need to match the single card and replace it.
        # teams.html might also have the single card
        pattern = re.compile(
            r'<div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba\(0,0,0,0\.2\);">\s*<div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0\.8rem; color: #888;"><span>Concentración 6 • 18/04/2026 10:00</span><span style="text-transform: uppercase; font-size: 0\.7rem; letter-spacing: 1px;">Visitante</span></div>\s*<div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: white; font-size: 0\.95rem; line-height: 1\.2; padding-right: 10px;">Lluïsos de Gràcia</strong><span style="font-size: 1\.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span></div>\s*</div>',
            re.MULTILINE
        )
        
        new_content = pattern.sub(target_block, content)
        
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(new_content)
            
        print(f"Updated {filepath}")
