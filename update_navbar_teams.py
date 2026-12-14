import os
import re

def update_nav_links(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Define the old patterns to replace
    # We look for the standard block of links and replace the teams part
    
    pattern = r'(<li><a href="teams.html" data-i18n="nav_teams">Equipos Senior</a></li>\s*<li><a href="teams.html\?cat=vet" data-i18n="nav_veterans">Veteranos</a></li>)'
    
    # In some files it might be slightly different (spacing, etc.)
    # Let's try to match the two links together
    
    submenu_html = """            <li>
                <a href="teams.html" data-i18n="nav_teams">Equipos</a>
                <ul class="submenu">
                    <li><a href="teams.html#dhf">D. Honor Femenina</a></li>
                    <li><a href="teams.html#primf">Primera División Fem.</a></li>
                    <li><a href="teams.html#copaf">Copa Catalana Fem.</a></li>
                    <li><a href="teams.html#termn">Tercera Nacional Masc.</a></li>
                    <li><a href="teams.html#pref">Preferente</a></li>
                    <li><a href="teams.html#segb">Segunda B</a></li>
                    <li><a href="teams.html#tera">Tercera A</a></li>
                    <li><a href="teams.html#terb">Tercera B</a></li>
                    <li><a href="teams.html#quaa">4a "A" (G6)</a></li>
                    <li><a href="teams.html#quaab">4a "B" (G5)</a></li>
                    <li><a href="teams.html#vet4b">Veteranos 4a 'B'</a></li>
                </ul>
            </li>"""

    new_content = re.sub(pattern, submenu_html, content, flags=re.DOTALL)

    if new_content == content:
        # Try individual line replacement if first pattern fails
        # Maybe they are not adjacent in some files
        pattern2 = r'<li><a href="teams.html" data-i18n="nav_teams">[^<]+</a></li>'
        new_content = re.sub(pattern2, submenu_html, content)
        
        # Remove the veterans link if it exists separately
        pattern3 = r'<li><a href="teams.html\?cat=vet" data-i18n="nav_veterans">[^<]+</a></li>'
        new_content = re.sub(pattern3, '', new_content)

    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file_path}")

if __name__ == "__main__":
    for root, dirs, files in os.walk('.'):
        for file in files:
            if file.endswith('.html'):
                update_nav_links(os.path.join(root, file))
