import os
import re

def update_navbar(file_path):
    if "installations.html" in file_path:
        return
        
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Define the new list item to insert
    new_item = '<li><a href="installations.html" data-i18n="nav_installations">Instalaciones</a></li>'
    
    # Check if already updated
    if 'href="installations.html"' in content:
        return

    # Look for the last link in the list (usually nav_info)
    # <li><a href="info.html" data-i18n="nav_info">Información</a></li>
    pattern = r'(<li><a href="info\.html"[^>]*>.*?</a></li>)'
    replacement = r'\1\n            ' + new_item
    
    new_content = re.sub(pattern, replacement, content)
    
    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file_path}")

if __name__ == "__main__":
    for root, dirs, files in os.walk('.'):
        for file in files:
            if file.endswith('.html'):
                update_navbar(os.path.join(root, file))
