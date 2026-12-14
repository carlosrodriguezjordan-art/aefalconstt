import os
import re

def update_navbar(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    lang_switcher_html = """            <div class="lang-switcher">
                <a href="#" class="lang-icon" title="Català">
                    <svg viewBox="0 0 9 6" xmlns="http://www.w3.org/2000/svg">
                        <rect width="9" height="6" fill="#f1bf00"/>
                        <rect width="9" height="0.66" y="0.66" fill="#d32f2f"/>
                        <rect width="9" height="0.66" y="2" fill="#d32f2f"/>
                        <rect width="9" height="0.66" y="3.33" fill="#d32f2f"/>
                        <rect width="9" height="0.66" y="4.66" fill="#d32f2f"/>
                    </svg>
                </a>
                <a href="#" class="lang-icon active" title="Español">
                    <svg viewBox="0 0 750 500" xmlns="http://www.w3.org/2000/svg">
                        <rect width="750" height="500" fill="#c60b1e"/>
                        <rect width="750" height="250" y="125" fill="#ffc400"/>
                    </svg>
                </a>
                <a href="#" class="lang-icon" title="English">
                    <svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
                        <path stroke="#fff" stroke-width="6" d="M0,0 L60,30 M60,0 L0,30"/>
                        <path stroke="#C8102E" stroke-width="4" d="M0,0 L60,30 M60,0 L0,30"/>
                        <path stroke="#fff" stroke-width="10" d="M30,0 v30 M0,15 h60"/>
                        <path stroke="#C8102E" stroke-width="6" d="M30,0 v30 M0,15 h60"/>
                    </svg>
                </a>
            </div>
"""

    # Look for nav-actions and inject before login button if not already there
    if 'class="lang-switcher"' in content:
        return # Already updated

    pattern = r'(<div class="nav-actions">)\s*(<a href="login\.html" class="btn btn-outline">Login</a>)'
    replacement = r'\1\n' + lang_switcher_html + r'            \2'
    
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
