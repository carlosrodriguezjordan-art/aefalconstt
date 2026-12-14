import os
import re

files_to_update = [
    'index.html', 'activities.html', 'coaches.html', 'info.html', 
    'installations.html', 'next.html', 'ppxtt.html', 'teams.html', 
    'login.html'
]

new_link = '            <li><a href="calendar.html" data-i18n="nav_fctt_calendar">Calendari FCTT</a></li>\n'

for filename in files_to_update:
    if not os.path.exists(filename):
        continue
        
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if already has the link
    if 'calendar.html' in content:
        print(f"Skipping {filename}, already has calendar link.")
        continue
    
    # Look for teams.html link or similar to insert after
    if 'href="teams.html"' in content:
        pattern = r'(<li><a href="teams\.html".*?</a></li>)'
        replacement = r'\1\n' + new_link
        new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)
        
        if new_content != content:
            with open(filename, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated {filename}")
        else:
            print(f"Could not find exact pattern in {filename}")
    else:
        print(f"Could not find teams.html link in {filename}")
