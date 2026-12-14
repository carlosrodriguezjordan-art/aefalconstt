import os
import glob

nav_link_old = '<li><a href="teams.html">Equipos</a></li>\n            <li><a href="info.html">Información</a></li>'
nav_link_new = '<li><a href="teams.html">Equipos</a></li>\n            <li><a href="ppxtt.html">PPXTT</a></li>\n            <li><a href="info.html">Información</a></li>'

files_updated = []

for filename in glob.glob('*.html'):
    if filename in ['dhf_raw.html', 'rfetm.html']: continue
    try:
        with open(filename, 'r', encoding='utf-8') as f:
            content = f.read()
            
        if 'href="ppxtt.html"' in content and filename != 'ppxtt.html':
            # Check if it's already there but has different indentation
            continue
            
        if '<li><a href="teams.html">Equipos</a></li>' in content:
            # Flexible replace with regex to handle potential formatting diffs
            import re
            pattern = re.escape('<li><a href="teams.html">Equipos</a></li>') + r'\s+' + re.escape('<li><a href="info.html">Información</a></li>')
            replacement = '<li><a href="teams.html">Equipos</a></li>\n            <li><a href="ppxtt.html">PPXTT</a></li>\n            <li><a href="info.html">Información</a></li>'
            
            if re.search(pattern, content):
                new_content = re.sub(pattern, replacement, content)
                with open(filename, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                files_updated.append(filename)
                print(f"Updated {filename}")
            else:
                print(f"Pattern not found (spacing diff?) in {filename}")

    except Exception as e:
        print(f"Error processing {filename}: {e}")

print(f"Total files updated: {len(files_updated)}")
