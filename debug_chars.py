import glob
import re

html_files = glob.glob('*.html')
seen_chars = set()

for file_path in html_files:
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except UnicodeDecodeError:
        try:
            with open(file_path, 'r', encoding='iso-8859-1') as f:
                content = f.read()
        except Exception:
            continue
            
    # Find non-ASCII characters
    non_ascii = re.findall(r'[^\x00-\x7F]+', content)
    for char_seq in non_ascii:
        if char_seq not in seen_chars:
            seen_chars.add(char_seq)
            # Find context
            start = content.find(char_seq)
            context = content[max(0, start-10):min(len(content), start+len(char_seq)+10)]
            print(f"File: {file_path}")
            print(f"Found: {char_seq} (hex: {char_seq.encode('utf-8','replace').hex()})")
            print(f"Context: {context}")
            print("-" * 20)
