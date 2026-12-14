import re

target_file = r"c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html"

with open(target_file, "r", encoding="utf-8") as f:
    content = f.read()

# Isolate the PRIMF block
start_marker = "<!-- PRIMERA DIVISION FEMENINA (Grup 3) -->"
end_marker = "<!-- CUARTA A B (Grup 5) -->"

if start_marker in content and end_marker in content:
    pre = content.split(start_marker)[0]
    post = content.split(end_marker)[1]
    primf_block = content.split(start_marker)[1].split(end_marker)[0]
    
    # Replace "Jornada " with "Concentración "
    primf_block = primf_block.replace("Jornada ", "Concentración ")
    # Replace "Pendiente • " with "Concentración 6 • "
    primf_block = primf_block.replace("Pendiente • 25/04/2026", "Concentración 6 • 25/04/2026")
    primf_block = primf_block.replace("Pendiente • 26/04/2026", "Concentración 6 • 26/04/2026")

    new_content = pre + start_marker + primf_block + end_marker + post
    
    with open(target_file, "w", encoding="utf-8") as f:
        f.write(new_content)
    print("Successfully updated Primera Femenina to Concentración.")
else:
    print("Could not find markers.")
