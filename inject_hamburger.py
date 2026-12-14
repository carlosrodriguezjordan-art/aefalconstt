import os
import glob

hamburger_html = '''        <div class="hamburger">
            <span></span>
            <span></span>
            <span></span>
        </div>'''

files_updated = []

for filename in glob.glob('*.html'):
    if filename in ['dhf_raw.html', 'rfetm.html']: continue # Skip raw/large data files
    try:
        with open(filename, 'r', encoding='utf-8') as f:
            content = f.read()
            
        if '<div class="hamburger">' in content:
            continue
            
        # Variations in spacing/quotes
        # Case 1: <div class="logo">...</div>
        # Case 2: <div class="logo">...</div>
        
        # We can look for the closing </div> of the logo and the start of <ul class="nav-links">
        import re
        pattern = r'(<div class="logo">.*?</div>)\s+(<ul class="nav-links">)'
        if re.search(pattern, content, re.DOTALL):
            new_content = re.sub(pattern, r'\1\n' + hamburger_html + r'\n        \2', content, flags=re.DOTALL)
            with open(filename, 'w', encoding='utf-8') as f:
                f.write(new_content)
            files_updated.append(filename)
            print(f"Updated {filename}")
        else:
             # Fallback if pattern is slightly different
             print(f"Pattern not found in {filename}")

    except Exception as e:
        print(f"Error processing {filename}: {e}")

print(f"Total files updated: {len(files_updated)}")
