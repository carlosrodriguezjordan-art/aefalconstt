import os

target_file = r"c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html"
source_file = r"c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\primf.html"

with open(source_file, "r", encoding="utf-8") as f:
    html_block = f.read()

with open(target_file, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Insert button
button_target = '<button class="league-btn active" onclick="showLeague(event, \'dhf\')">D. Honor Femenina</button>'
button_replacement = button_target + '\n                <button class="league-btn" onclick="showLeague(event, \'primf\')">Primera División Fem.</button>'

content = content.replace(button_target, button_replacement)

# 2. Insert HTML Block
# DHF ends before <!-- CUARTA A B (Grup 5) -->
# Let's find <!-- CUARTA A B (Grup 5) -->
div_target = '            <!-- CUARTA A B (Grup 5) -->'
div_replacement = html_block + '\n\n' + div_target

if div_target in content:
    content = content.replace(div_target, div_replacement)
else:
    print("Could not find the target for DIV insertion.")

with open(target_file, "w", encoding="utf-8") as f:
    f.write(content)

print("Injected Primera Femenina successfully!")
