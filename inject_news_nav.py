import os
import re

html_dir = '.'
nav_news_link = '            <li><a href="index.html#news" data-i18n="nav_news">Noticias</a></li>'

for f in os.listdir(html_dir):
    if f.endswith('.html') and f != 'firebase_setup.html':
        path = os.path.join(html_dir, f)
        with open(path, 'r', encoding='utf-8') as file:
            content = file.read()
        
        # Check if the nav_home link exists
        home_pattern = r'(<li><a href="index\.html" data-i18n="nav_home">Inicio</a></li>)'
        
        if re.search(home_pattern, content) and 'data-i18n="nav_news"' not in content:
            new_content = re.sub(home_pattern, r'\1\n' + nav_news_link, content)
            if new_content != content:
                with open(path, 'w', encoding='utf-8') as file:
                    file.write(new_content)
                print(f"Updated {f}")

# Update public.js
js_path = os.path.join(html_dir, 'js', 'public.js')
if os.path.exists(js_path):
    with open(js_path, 'r', encoding='utf-8') as f:
        js_content = f.read()
    
    # Check if nav_news already exists
    if "'nav_news'" not in js_content:
        # For Catalan
        js_content = js_content.replace("'nav_home': 'Inici',", "'nav_home': 'Inici',\n        'nav_news': 'Notícies',")
        # For Spanish
        js_content = js_content.replace("'nav_home': 'Inicio',", "'nav_home': 'Inicio',\n        'nav_news': 'Noticias',")
        # For English
        js_content = js_content.replace("'nav_home': 'Home',", "'nav_home': 'Home',\n        'nav_news': 'News',")
        
        with open(js_path, 'w', encoding='utf-8') as f:
            f.write(js_content)
        print("Updated js/public.js")
