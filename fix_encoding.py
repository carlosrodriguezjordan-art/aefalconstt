
import os

root = r"c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"

fixes = [
    (b"\xc3\xb3", "ó"),
    (b"\xc3\xa1", "á"),
    (b"\xc3\xa9", "é"),
    (b"\xc3\xad", "í"),
    (b"\xc3\xb1", "ñ"),
    (b"\xc3\x93", "Ó"),
    (b"\xc3\x81", "Á"),
    (b"\xc3\x89", "É"),
    (b"\xe2\x86\x97", "↗"),
    (b"\xc3\xa2\xe2\x80\xa0\xe2\x80\x94", "↗"),
    (b"\xc3\xa2\x86\x97", "↗"),
    (b"CER\xc3\x83\x81MICA", "CERÁMICA"),
    (b"CER\xc3\x83\xa1MICA", "CERÁMICA"),
    (b"CER\xc3\x83\x20MICA", "CERÁMICA"),
    (b"CER\xc3\x20MICA", "CERÁMICA"),
    (b"CER\xc3\x81 MICA", "CERÁMICA"),
    (b"CER\xc3\xa1 MICA", "CERÁMICA"),
    (b"CER\xc3\x83\xa2\x20MICA", "CERÁMICA"),
    (b"CER\xc3\xa2\x20MICA", "CERÁMICA"),
    (b"PABELL\xc3\x83\x93N", "PABELLÓN"),
    (b"PABELL\xc3\x93N", "PABELLÓN"),
    (b"PABELL\xc3\x83\xb3N", "PABELLÓN"),
    (b"PABELL\xc3\xb3N", "PABELLÓN"),
    (b"UNI\xc3\x83\x93", "UNIÓ"),
    (b"UNI\xc3\x93", "UNIÓ"),
    (b"MIR\xc3\x83\x93", "MIRÓ"),
    (b"MIR\xc3\x93", "MIRÓ")
]

for filename in os.listdir(root):
    if filename.endswith(".html"):
        filepath = os.path.join(root, filename)
        with open(filepath, 'rb') as f:
            content = f.read()
            
        changed = False
        for target, replacement in fixes:
            if target in content:
                content = content.replace(target, replacement.encode('utf-8'))
                changed = True
        
        if changed:
            with open(filepath, 'wb') as f:
                f.write(content)
            print(f"Fixed: {filename}")
