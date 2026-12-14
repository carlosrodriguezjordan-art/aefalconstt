import os

files = ["next.html", "next_test.html"]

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

for fpath in files:
    if os.path.exists(fpath):
        with open(fpath, "r", encoding="utf-8") as f:
            content = f.read()

        # Find the card block string that starts with `<div class="card"...` and ends with `</div>`
        # Using string split or index since the text might have weird characters
        start_idx = content.find('<div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">\n                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;"><span>Concentración 6 • 18/04/2026 10:00</span>')
        
        if start_idx != -1:
            end_idx = content.find('</div>', start_idx) + 6 # end of the inner flex div
            end_idx = content.find('</div>', end_idx) + 6 # end of second inner flex div
            end_idx = content.find('</div>', end_idx) + 6 # end of the card div itself
            
            old_block = content[start_idx:end_idx]
            
            if "Llu" in old_block:  # Just making sure we caught the right card
                content = content.replace(old_block, target_block)
                with open(fpath, "w", encoding="utf-8") as f:
                    f.write(content)
                print(f"File {fpath} replaced successfully.")
            else:
                print(f"Block found but didn't match expected content in {fpath}")
        else:
            print(f"Start index not found in {fpath}")
