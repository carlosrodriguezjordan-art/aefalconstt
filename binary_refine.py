
import os

root = r"c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"

# Targeted replacements to fix character identity issues
# Using raw byte sequences or strictly safe character definitions to avoid Python's own encoding handling from mangling them
replacements = [
    # MONGLED -> CORRECT
    (b"CER\xc3\x83\x20MICA", b"CER\xc3\x81MICA"),
    (b"CER\xc3\xa3\x20MICA", b"CER\xc3\x81MICA"),
    (b"CER\xc3\x83MICA", b"CER\xc3\x81MICA"),
    (b"UNI\xc3\x83\x93", b"UNI\xc3\x93"),
    (b"PABELL\xc3\x83\x93N", b"PABELL\xc3\x93N"),
    (b"IN\xc3\x83\x89S", b"IN\xc3\x89S"),
    (b"ANDR\xc3\x83\x89S", b"ANDR\xc3\x89S"),
    (b"MIR\xc3\x83\x93", b"MIR\xc3\x93"),
    (b"â†—", b"\xe2\x86\x97"), # Standard arrow
    (b"â†—", b"\xe2\x86\x97"), # Often appears twice in Mojibake searches
]

# Standard 2-byte UTF8 Mojibake
standard_utf8 = [
    (b"\xc3\x83\xc2\xb3", b"\xc3\xb3"), # Ã³ -> ó
    (b"\xc3\x83\xc2\xa1", b"\xc3\xa1"), # Ã¡ -> á
    (b"\xc3\x83\xc2\xa9", b"\xc3\xa9"), # Ã© -> é
    (b"\xc3\x83\xc2\xad", b"\xc3\xad"), # Ã­ -> í
    (b"\xc3\x83\xc2\xb1", b"\xc3\xb1"), # Ã± -> ñ
]

for filename in os.listdir(root):
    if filename.endswith(".html"):
        filepath = os.path.join(root, filename)
        with open(filepath, 'rb') as f:
            content = f.read()
        
        original = content
        for target, replacement in replacements:
            content = content.replace(target, replacement)
        
        for target, replacement in standard_utf8:
            content = content.replace(target, replacement)
            
        if content != original:
            with open(filepath, 'wb') as f:
                f.write(content)
            print(f"Refined: {filename}")
