
import sys

with open(r'c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\rfetm.html', 'rb') as f:
    content = f.read()

# Look for LLEDONERA
try:
    index = content.find(b'LLEDONERA')
    if index != -1:
        # Get 100 bytes around it
        start = max(0, index - 50)
        end = min(len(content), index + 100)
        snippet = content[start:end]
        print(f"Snippet: {snippet}")
        # Try to decode with various encodings
        for enc in ['utf-8', 'iso-8859-1', 'cp1252']:
            try:
                print(f"{enc}: {snippet.decode(enc)}")
            except:
                pass
    else:
        print("LLEDONERA not found in bytes")
except Exception as e:
    print(f"Error: {e}")
